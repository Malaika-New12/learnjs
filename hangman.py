import random

words = ["apple", "python", "chair", "phone", "computer"]

secret_word = random.choice(words)

lives = 6

display = []

for letter in secret_word:
    display.append("_")

print("Welcome to Hangman!")
print(display)


while lives > 0:

    guess = input("Enter a letter: ").lower()

    if guess in secret_word:

        for position in range(len(secret_word)):
            if secret_word[position] == guess:
                display[position] = guess

        print("Correct Guess!")

    else:
        lives = lives - 1
        print("Wrong Guess!")
        print("Lives Left:", lives)

    print(display)

    if "_" not in display:
        print("Congratulations! You Win!")
        break

if lives == 0:
    print("Game Over!")
    print("The word was:", secret_word)