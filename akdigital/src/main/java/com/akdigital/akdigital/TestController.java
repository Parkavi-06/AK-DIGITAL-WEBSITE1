
package com.akdigital.akdigital;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/")
    public String home() {
        return "AK DIGITAL Backend Connected Successfully!";
    }
}
