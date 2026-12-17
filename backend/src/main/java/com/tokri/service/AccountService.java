package com.tokri.service;

import com.tokri.dto.AccountResponse;
import com.tokri.dto.UpdateAccountRequest;
import com.tokri.entity.User;
import com.tokri.exception.ApiException;
import com.tokri.repository.OrderRepository;
import com.tokri.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Loads and updates the authenticated user's profile and order summary without exposing credentials.
 */
@Service
public class AccountService {
    private final UserRepository users;
    private final OrderRepository orders;

    public AccountService(UserRepository users, OrderRepository orders) {
        this.users = users;
        this.orders = orders;
    }

    @Transactional(readOnly = true)
    public AccountResponse getAccount(String email) {
        return toResponse(findUser(email));
    }

    @Transactional
    public AccountResponse updateName(String email, UpdateAccountRequest req) {
        User user = findUser(email);
        user.setName(req.name().trim());
        return toResponse(users.save(user));
    }

    private User findUser(String email) {
        return users.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Please log in again"));
    }

    private AccountResponse toResponse(User user) {
        String email = user.getEmail();
        return new AccountResponse(
                user.getId(),
                user.getName(),
                email,
                orders.countByUserEmail(email),
                orders.sumTotalByUserEmail(email));
    }
}
