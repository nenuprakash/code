import math


def is_prime(n: int) -> bool:
    """
    Check if a number is prime.
    
    A prime number is a positive integer greater than 1 that has
    no positive divisors other than 1 and itself.
    """
    if n <= 1:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False

    # Check odd divisors up to the square root of n
    for i in range(3, int(math.isqrt(n)) + 1, 2):
        if n % i == 0:
            return False

    return True


def get_primes_in_range(start: int, end: int) -> list:
    """Return a list of prime numbers between start and end (inclusive)."""
    return [num for num in range(start, end + 1) if is_prime(num)]


if __name__ == "__main__":
    # Test cases
    test_numbers = [1, 2, 3, 4, 17, 18, 29, 49, 97]
    print("--- Sample Test Cases ---")
    for num in test_numbers:
        result = is_prime(num)
        print(f"{num:2d} -> {'Prime' if result else 'Not Prime'}")

    # Primes in a range (1 to 50)
    print("\n--- Primes between 1 and 50 ---")
    print(get_primes_in_range(1, 50))

    # Interactive user input
    print("\n--- Check Your Own Number ---")
    try:
        user_input = int(input("Enter an integer to check: "))
        if is_prime(user_input):
            print(f"✅ {user_input} is a Prime Number!")
        else:
            print(f"❌ {user_input} is NOT a Prime Number.")
    except ValueError:
        print("Please enter a valid integer.")
