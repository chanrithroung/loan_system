package com.example.loansystem.utils;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.ThreadLocalRandom;

public final class CodeGenerator {

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

    private CodeGenerator() {
    }

    public static String generate(String prefix) {
        int random = ThreadLocalRandom.current().nextInt(1000, 9999);
        return prefix + "-" + LocalDateTime.now().format(FORMATTER) + "-" + random;
    }
}
