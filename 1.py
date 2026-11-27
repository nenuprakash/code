def get_next_number(n: int) -> int:
    """Calculate the sum of the squares of digits of n."""
    total_sum = 0
    while n > 0:
        digit = n % 10
        total_sum += digit ** 2
        n //= 10
    return total_sum


def is_happy(n: int) -> bool:
    """
    Determine if a number is a Happy Number.
    
    A happy number is defined by the following process:
    - Replace the number with the sum of the squares of its digits.
    - Repeat the process until the number equals 1 (happy),
      or it loops endlessly in a cycle that does not include 1 (unhappy).
    """
    if n <= 0:
        return False

    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = get_next_number(n)

    return n == 1


if __name__ == "__main__":
    # Test with sample numbers
    test_numbers = [19, 7, 2, 4, 20]
    print("--- Sample Test Cases ---")
    for num in test_numbers:
        result = is_happy(num)
        print(f"{num} -> {'Happy Number' if result else 'Not a Happy Number'}")

    # Interactive input from user
    print("\n--- Check Your Own Number ---")
    try:
        user_input = int(input("Enter a positive integer: "))
        if is_happy(user_input):
            print(f"🎉 {user_input} is a Happy Number!")
        else:
            print(f"❌ {user_input} is not a Happy Number.")
    except ValueError:
        print("Please enter a valid integer.")
