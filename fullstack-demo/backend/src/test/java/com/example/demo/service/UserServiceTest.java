package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    void getAllUsers_shouldReturnAllUsers() {
        User u1 = new User(1L, "张三", "zhangsan@example.com", "13800138000");
        User u2 = new User(2L, "李四", "lisi@example.com", "13900139000");
        when(userRepository.findAll()).thenReturn(Arrays.asList(u1, u2));

        List<User> result = userService.getAllUsers();

        assertEquals(2, result.size());
        assertEquals("张三", result.get(0).getName());
        verify(userRepository).findAll();
    }

    @Test
    void getUserById_whenExists_shouldReturnUser() {
        User user = new User(1L, "张三", "zhangsan@example.com", "13800138000");
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        Optional<User> result = userService.getUserById(1L);

        assertTrue(result.isPresent());
        assertEquals("zhangsan@example.com", result.get().getEmail());
    }

    @Test
    void getUserById_whenMissing_shouldReturnEmpty() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertTrue(userService.getUserById(99L).isEmpty());
    }

    @Test
    void createUser_whenEmailUnique_shouldSaveUser() {
        User input = new User("王五", "wangwu@example.com", "13700137000");
        User saved = new User(3L, "王五", "wangwu@example.com", "13700137000");
        when(userRepository.existsByEmail("wangwu@example.com")).thenReturn(false);
        when(userRepository.save(input)).thenReturn(saved);

        User result = userService.createUser(input);

        assertEquals(3L, result.getId());
        assertEquals("王五", result.getName());
        verify(userRepository).save(input);
    }

    @Test
    void createUser_whenEmailDuplicated_shouldThrow() {
        User input = new User("王五", "wangwu@example.com", "13700137000");
        when(userRepository.existsByEmail("wangwu@example.com")).thenReturn(true);

        RuntimeException ex = assertThrows(RuntimeException.class, () -> userService.createUser(input));

        assertEquals("Email already exists", ex.getMessage());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void updateUser_whenExists_shouldUpdateFields() {
        User existing = new User(1L, "张三", "zhangsan@example.com", "13800138000");
        User details = new User("张三丰", "zhangzf@example.com", "13600136000");
        when(userRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(userRepository.save(existing)).thenReturn(existing);

        User result = userService.updateUser(1L, details);

        assertEquals("张三丰", result.getName());
        assertEquals("zhangzf@example.com", result.getEmail());
        assertEquals("13600136000", result.getPhone());
        verify(userRepository).save(existing);
    }

    @Test
    void updateUser_whenMissing_shouldThrow() {
        User details = new User("张三丰", "zhangzf@example.com", "13600136000");
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(RuntimeException.class, () -> userService.updateUser(99L, details));

        assertEquals("User not found", ex.getMessage());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void deleteUser_shouldCallDeleteById() {
        userService.deleteUser(1L);

        verify(userRepository).deleteById(1L);
    }
}
