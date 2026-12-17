package com.tokri.controller;

import com.tokri.dto.AccountResponse;
import com.tokri.dto.UpdateAccountRequest;
import com.tokri.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;

@RestController
@RequestMapping("/api/account")
public class AccountController {
    private final AccountService account;

    public AccountController(AccountService account) {
        this.account = account;
    }

    @GetMapping
    public AccountResponse me(Principal principal) {
        return account.getAccount(principal.getName());
    }

    @PutMapping
    public AccountResponse update(@Valid @RequestBody UpdateAccountRequest req, Principal principal) {
        return account.updateName(principal.getName(), req);
    }
}
