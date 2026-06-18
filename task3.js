function isPalindrome(str) {
    const cleaned = str
        .toLowerCase()
        .replace(/\s/g, "");

    return cleaned === cleaned.split("").reverse().join("");
}

console.log(isPalindrome("racecar"));
console.log(isPalindrome("Hello"));
console.log(isPalindrome("A man a plan a canal Panama"));