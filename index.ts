import keytar from "keytar";

await keytar.setPassword("com.keytar.test", "oskar.cokl@example.com", "secret-woooo");

const password = await keytar.getPassword("com.keytar.test", "oskar.cokl@example.com");

if (password === null) {
    console.log("Not found");
} else {
    console.log("Found", password);
}

keytar.deletePassword("com.keytar.test", "oskar.cokl@example.com");