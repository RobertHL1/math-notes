---
title: "Chapter 1 — Integers and Number Theory"
---

<div class="pdf-buttons">
  <a class="pdf-button pdf-complete" href="../../pdfs/grade08/chapter01_integers_number_theory/chapter01-complete.pdf">
    PDF — With Solutions
  </a>
  <a class="pdf-button pdf-student" href="../../pdfs/grade08/chapter01_integers_number_theory/chapter01-student.pdf">
    PDF — Without Solutions
  </a>
</div>

## 1. Squares, Square Roots, and Cubes Review (Exponents)

---

> [!example] Example 1.1
> How many blue rocks and how many orange rocks are there? Which group is easier to count?
>
> ![Blue rocks scattered and orange rocks arranged in rows|1000](./images/rockcounting.png)

> [!success]- Answer
> 18 of both colors. Personally, I find when they are arranged nicely it is easier to count and rarer to experience the horror of losing count.

---

Multiplication is a shorthand for repeated addition. We can visualize multiplication as a rectangle, or arranged rows. This arrangement makes things easier to count.

Division asks, can we split this up into equal groups?

> [!note] Definition
> A **multiple** of an integer is the product of that integer with another integer.
> $18$ is a multiple of $6$ since $18 = 6 \cdot 3$

> [!note] For any integers $a$ and $b$, the product $ab$ is a multiple of $a$ AND $b$

> [!note] Definition
> An integer $m$ is **divisible** by another integer $n$ when the quotient $\frac{m}{n}$ is also an integer.

> [!note] When $d \ne 0$, the following statements mean the same thing:
>
> 1. n is a **multiple** of d
> 2. n is **divisible** by d
> 3. d is a **divisor** of n
> 4. d is a **factor** of n
> 5. d **divides** n
> 6. $d \mid n$

> [!abstract] Divisibility is Transitive
> If $a | b$ and $b|c$ then $a | c$.

---

A **<u>square</u>** is a shape with four equal sides and four corners. Continuing the rock arrangements analogy: we get a square when we have equal amounts of columns and rows. This occurs when we multiply a number by itself or in other words: multiplying two equal numbers.

$4 \times 4 = 4 + 4 + 4 + 4 = 16$. We call $16$ a **<u>perfect square</u>** since it can represented as a number multiplied by itself.

![Square|1000](./images/square.png)

> [!example] Example 1.2
> Find the first 16 perfect squares, starting from 0, ending at 15.

> [!success]- Solution
> ![Perfect squares for roots 0 through 15|700](./images/perfect-squares.png)

---

**<u>Exponents</u>** are a shorthand for representing repeated multiplications of a number by itself. We write an exponent as a small number that goes to the top right of the number being multiplied by itself, this top right number represents the number of times we are multiplying the number. Perfect squares can be written as a number with an exponent of 2, e.g. $16 = 4^2$

$$
\begin{align*}
4^4 &= 4 \times 4 \times 4 \times 4\\
4^3 &= 4 \times 4 \times 4 \leftarrow \text{Perfect Cubes have a 3 as their exponent}\\
4^2 &= 4 \times 4 \leftarrow \text{Perfect Squares have a 2 as their exponent}\\
4^1 &= 4\\
4^0 &= ??? \rightarrow 1
\end{align*}
$$

---

Basic Exponent Rules

1. $b^e \times b^f = b^{e + f}$ Ex: $2^3 \times 2^5 = 2^{3 + 5} = 2^8$
2. $\frac{b^e}{b^f} = b^{e - f}$ Ex: $2^5 \div 2^2 = 2^{5 - 2} = 2^3$
3. $(b^e)^f = b^{e \times f}$

> [!warning] Common Mistake
> $-5^2 \ne (-5)^2$!!!!! Remember BEDMAS

Exponents appear often when finding prime factorizations and can help us arrange and simplify fractions even more efficiently.

---

A **<u>perfect cube</u>** is a number that is a number multiplied by itself three times. E.g. $2^3 = 2 \times 2 \times 2 = 8$.

> [!example] Example 1.3
> Find the first 11 perfect cubes, starting from 0 and ending at 10.

> [!success]- Solution
> ![Perfect cubes for roots 0 through 10|700](./images/perfect-cubes.png)

---

A cube is a geometric solid where the length, width, and height are all equal. We can imagine this as having stacked layers of rocks on top of each other. The **<u>volume</u>** of a cube is the product of all three sides, below that would be $s^3$.

![Cube|1000](./images/cube.png)

---

Operations in math often come as opposites or **<u>inverses</u>**.

For example, addition and subtraction are inverse operations. Multiplication and Division are inverse operations.

Inverse operations can also be thought of as an "undo" button.

![inverseops1|1000](./images/inverseaddsub.png)

---

Squares and Cubes also have inverse operations called **<u>Square Roots</u>** and **<u>Cube Roots</u>** respectively. We represent roots with a **<u>radical</u>** symbol.

![Powers and Roots|1000](./images/powers-and-roots.png)

![Roots|1000](./images/radicals.png)

---

$\sqrt16$ is asking what nonnegative number times itself is $16$?

> [!example] Example 1.4
> If I have a square with an area of 16, what is the side length of the square.

> [!success]- Solution
> $\sqrt16 = 4 \iff 4^2 = 16$

---

> [!note] Note
> $9^2 = 81$, $(-9)^2 = 81$ so then what is $\sqrt{81}$??? We usually pick the **<u>principal square root</u>** which is the nonnegative number. It is customary for the radical symbol to mean find the principal square root. However, if you were asked to solve $x^2 = 25$ for x, $x = \pm 5$
>
> The principal square root is the nonnegative root we’ve agreed to use when we write $\sqrt{x}$. This convention to choose the nonnegative gives the radical one value, so it can act as a function. (You will learn about functions later, a function must give one output from one input.)
>
> Why choose the nonnegative one? Think of a square with area $81\text{ cm}^2$. Its side length is $9\text{ cm}$. More generally, if you start with a nonnegative number and square it, the square root takes you back to where you started. The negative root is still there when you ask for all the solutions to an equation.

> [!note] Note
> Can you have a square root of a negative number?
> e.g. $\sqrt{-4}$
> No Real Number solution, but there is more to this story...
> **<u>complex/imaginary numbers</u>**

---

$\sqrt[3]{27}$ is asking what number times itself 3 times is $27$?

> [!example] Example 1.5
> If I have a cube with a volume of 27, what is the side length of the cube?

> [!success]- Solution
> $\sqrt[3]{27} = 3 \iff 3^3 = 27$

> [!note] Note
> Can you find the odd root of a negative number? YES!
> $\sqrt[3]{-27} = -3 \iff (-3) ^ 3 = -27$

---

## 2. Integers Review: Factor Trees, Prime Factorization, Divisibility Rules, Prime and Composite Numbers

---

**<u>Integers</u>** are the numbers we use for counting indivisible objects such as people, pennies, and cars etc...

We can think of negative integers as the ones we use to count backward when subtracting objects from a group.

---

A positive integer is **<u>prime</u>** if it is larger than one and has only two unique factors: one and itself. ${2, 3, 5, 7, 11, 809}$ are all examples of prime numbers.

Prime numbers have been of particular fascination to mathematicians for millennia. Is there a pattern between successive prime numbers? Twin Prime conjecture.

---

We are also constantly using prime numbers in the realm of cryptography. Cryptography involves protecting information being sent between two individuals over the internet, something sensitive like banking information.

RSA is one such cryptography technique that leverages the fact that computers can easily compute the product of two large primes, but given the product cannot necessarily find the factors easily.

---

A **<u>composite number</u>** is a positive integer greater than one that has at least one divisor other than one and itself. A composite number can be "composed" of other numbers via multiplication.

---

> [!example] Example 2.1 - — Composite Numbers
> Show that $12$, $60$, and $77$ are composite.

> [!success]- Solution
> For each number, find a pair of factors greater than $1$.
>
> $$
> 12=3\times4,\qquad 60=6\times10,\qquad 77=7\times11.
> $$
>
> Each factorization gives divisors besides $1$ and the number itself, so all three numbers are composite.

---

> [!error] Common mistake
> **<u>1 is not considered prime, 1 is NOT considered composite either!</u>**

---

Visually speaking, a composite number can be broken up into multiple possible "rectangles" with integer widths and length. For example, the number 12 has 6 factors: (1, 12), (2, 6), (4, 3). A prime number has only one such rectangle representation!

![Twelve|1000](./images/composite_pebbles.png)

---

We really like to use highly composite numbers in situations where we have break things up into many equal parts. For example, the number 60 is highly composite and we use this fact when telling time. There are 60 seconds in a minute, 60 minutes in an hour. We use 60 to be able to say things like: "see you in half an hour", "come over at quarter past 5", "class starts in three quarters of an hour".

---

How can we check if a number is prime? Checking for primality becomes quite laborious very quickly even with good methods.

---

> [!abstract] **<u>The Sieve of Eratosthenes</u>**
> The Sieve of Eratosthenes is an algorithm that is used to determine what numbers are prime or composite up to a certain value. This ancient Greek algorithm was developed by the mathematician Eratosthenes in ~230 BC.

A sieve is a fine wire mesh that is used to separate different kinds of matter from each other, in this case we are filtering out the composite numbers from the prime numbers.

---

> [!abstract] **<u>The Sieve of Eratosthenes</u>**
> Steps of the algorithm:
>
> 1.  First, you create a list of all the integers from 2 up to your desired maximum number. I recommend writing them in a grid format.
> 2.  Circle the first number in the list that is not crossed out. (This should be 2 the first time.)
> 3.  Cross out all multiples of that number (except for the number itself).
> 4.  Repeat steps 2 and 3 until there are no more numbers that have been circled or crossed out.
>     Note: Knowing why this process works is more important than memorizing the name of the algorithm.

> [!example] Example 2.2 - — Primes Below 100
>
> 1. Use the sieve to find all primes below $100$.
>
>    ![Grid of integers for the sieve|1000](./images/eratosthenes.png)
>
> 2. How many even prime numbers are there?
> 3. How many prime numbers are multiples of $10$?

> [!success]- Solution
>
> 1. Use the numbers from $2$ through $99$. Circle $2$ and cross out its multiples starting at $4$. Repeat with $3$ starting at $9$, with $5$ starting at $25$, and with $7$ starting at $49$. Smaller multiples were already removed by an earlier prime. Every composite below $100$ has a prime factor below $10$, so those four passes remove every composite. The primes left are
>    $$
>    \begin{gathered}
>    2,\,3,\,5,\,7,\,11,\,13,\,17,\,19,\,23,\,29,\,31,\,37,\,41,\\
>    43,\,47,\,53,\,59,\,61,\,67,\,71,\,73,\,79,\,83,\,89,\,97.
>    \end{gathered}
>    $$
> 2. There is exactly one even prime, $\boxed{2}$. Every larger even integer has $2$ as a proper divisor.
> 3. There are $\boxed{0}$ primes that are multiples of $10$. Every positive multiple of $10$ is at least $10$ and has $2$ and $5$ as proper divisors.

---

> [!note] Note
> If a positive integer $n \gt 1$ has NO prime divisor p such that $p \leq \sqrt{n}$, then $n$ is prime.
> We noticed this fact from observing the Sieve of Eratosthenes. When we cross out multiples of primes, we only need to consider primes up to the square root of the maximum number we are checking.
> This is the standard way of determining the **primality** of a number.

> [!example] Example 2.3 - Determining Primality

1. Is 221 prime or composite?
1. Is 223 prime or composite?

> [!success]- Solution
>
> 1. $221 = 13 \times 17 \implies \boxed{\text{composite}}$
> 2. $223$, $\sqrt{223} \approx 14.93$, Therefore we must check if 223 is divisible by any primes up to 13. We find that it 223 is not divisible by any of those primes and so 223 is $\boxed{\text{prime}}$

---

A **<u>Factor Tree</u>** is a diagram that breaks up a number greater than one into its prime factors.
We can create one with the following algorithm.

1.  Write a positive integer.
2.  Circle any uncircled prime in your diagram
3.  Draw a box around any unboxed composite numbers in the diagram
4.  For any number that is boxed, find a pair of its factors/divisors greater than 1. Write each of these below the boxed integer and draw lines to them from the boxed integer.
5.  If you drew new branches in step 4, return to step 2. Otherwise, continue to step 6.
6.  Verify that the number you started with in step 1 is the product of all circled primes in your factor tree.

---

> [!example] Example 2.4 - — Factor Trees for 60
> Create a factor tree for $60$. What do all valid factor trees for $60$ have in common?

> [!success]- Solution
> One way to start is $60=6\times10$. Split both composite factors into primes: $6=2\times3$ and $10=2\times5$.
>
> $$
> 60=(2\times3)(2\times5)=2\times2\times3\times5=\boxed{2^2\times3\times5}.
> $$
>
> Starting with a different pair, such as $60=4\times15$, gives $(2\times2)(3\times5)$. The branches can differ, but every complete tree has the same prime leaves, including two copies of $2$.
>
> ![Different factor trees for 60](./images/factor-trees.png)

---

> [!note] Note
> The **<u>prime factorization</u>** of an integer is the product of primes equal to that integer.

> [!example] Example 2.5 - Finding Prime Factorizations
>
> 1. 15
> 1. 42
> 1. 81

> [!success]- Solution
>
> 1. $15 = 3 \cdot 5$
> 1. $42 = 6 \cdot 7 = 2 \cdot 3 \cdot 7$
> 1. $81 = 9^2 = (3^2)^2 = 3^4$

---

> [!abstract] **<u>The Fundamental Theorem of Arithmetic</u>**
> Every positive integer greater than 1 has one unique prime factorization, ignoring the order of the factors.

> [!example] Example 2.6 - — Why 1 Is Excluded from the Primes
> Why would counting $1$ as a prime conflict with the Fundamental Theorem of Arithmetic?

> [!success]- Solution
> For example, $6=2\times3$. Since multiplying by $1$ leaves the product unchanged, we could also write $6=1\times2\times3$ or $6=1\times1\times2\times3$. If $1$ were prime, these would be different prime factorizations of $6$. Excluding $1$ allows each integer greater than $1$ to have a unique prime factorization up to order.

---

### Divisibility Rules for Integers

#### Divisibility by 1

> [!note]
> Every integer is divisible by 1. Dividing by 1 gives the same integer with no remainder.

> [!example] Example 2.7 - Determine if the following are divisible by 1.
>
> 1. 1
> 2. 37
> 3. 0
> 4. 120389407298

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. Yes}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> Every integer is divisible by $1$ because $n=1\cdot n$. This includes $0$, since $0=1\cdot0$.

---

#### Divisibility by 2

> [!note]
> An integer is divisible by 2 if its units digit is even. The even digits are 0, 2, 4, 6, and 8.
>
> The **units digit**, also called the **ones digit**, is the rightmost digit of an integer. If a decimal point is shown, it is the digit immediately to the left of the decimal point.

> [!example] Example 2.8 - Determine if the following are divisible by 2.
>
> 1. 8
> 2. 89
> 3. 108
> 4. 120389407298173942031879428107342

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> The units digits are $8$, $9$, $8$, and $2$. Only the second number ends in an odd digit.

---

#### Divisibility by 3

> [!note]
> An integer is divisible by 3 if the sum of its digits is divisible by 3.
> For example, $1 + 2 + 3 = 6$, so 123 is divisible by 3.

Let $\overline{abc}$ be the three-digit number with digits $a$, $b$, and $c$.

$$
\begin{aligned}
\overline{abc} &= 100a + 10b + c \\
               &= (99 + 1)a + (9 + 1)b + c \\
               &= 99a + a + 9b + b + c \\
               &= (99a + 9b) + (a + b + c).
\end{aligned}
$$

Since $99a + 9b$ is always a multiple of $3$, the number $\overline{abc}$ is divisible by $3$ exactly when its digit sum $a + b + c$ is divisible by $3$.

> [!example] Example 2.9 - Determine if the following are divisible by 3.
>
> 1. 21
> 2. 34
> 3. 507
> 4. 12048

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> The digit sums are $2+1=3$, $3+4=7$, $5+0+7=12$, and $1+2+0+4+8=15$. Only $7$ is not a multiple of $3$.

<div style="break-after: page;"></div>

---

#### Divisibility by 4

> [!note]
> An integer is divisible by 4 if the number formed by its last two digits is divisible by 4. The earlier digits contribute multiples of 100, which is divisible by 4.
>
> Alternatively, it can be easier to check division by two twice, if the result is an integer then the number is divisible by 4.
>
> For example, 1316 is divisible by 4 because 16 is divisible by 4.

> [!example] Example 2.10 - Determine if the following are divisible by 4.
>
> 1. 24
> 2. 114
> 3. 700
> 4. 120381203498709278128

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> The last two digits give $24$, $14$, $00$, and $28$. We have $24=4\cdot6$, $0=4\cdot0$, and $28=4\cdot7$, but $14=4\cdot3+2$.

---

#### Divisibility by 5

> [!note]
> An integer is divisible by 5 if its units digit is 0 or 5. Multiples of 5 alternate between these two endings.

> [!example] Example 2.11 - Determine if the following are divisible by 5.
>
> 1. 35
> 2. 42
> 3. 108
> 4. 982734189234098723490871235

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. No}\quad\text{4. Yes}}$
>
> The units digits are $5$, $2$, $8$, and $5$. A multiple of $5$ ends in $0$ or $5$, so only the first and fourth numbers qualify.

---

#### Divisibility by 6

> [!note]
> An integer is divisible by 6 if it is divisible by **both 2 and 3**. Check that the units digit is even and that the digit sum is divisible by 3.
>
> For example, 234 is even and $2 + 3 + 4 = 9$, so 234 is divisible by 6.

> [!example] Example 2.12 - Determine if the following are divisible by 6.
>
> 1. 18
> 2. 27
> 3. 124
> 4. 12048

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. No}\quad\text{4. Yes}}$
>
> A multiple of $6$ must be even and divisible by $3$. Both $18$ and $12048$ are even and have digit sums divisible by $3$ ($9$ and $15$). The number $27$ is odd, and the digits of $124$ add to $7$.

---

#### Divisibility by 7

> [!note]
> Double the units digit and subtract it from the number formed by the remaining digits. The original integer is divisible by 7 if the result is a multiple of 7. Repeat the process if the result is still large.
>
> For example, for 203, calculate $20 - 2 \times 3 = 14$. Since 14 is a multiple of 7, so is 203.

The reason this works is tricky. Let $b$ be the units digit, $a$ is the number formed from the remaining digits. Notice that $10a + b$ is then the original number.
$$10a + b = 10(a - 2b) + 21b$$
$21b$ is always divisible by 7, 10 is not divisible by 7, so if (a - 2b) is divisible by 7 then $10a + b$ is divisible by 7

> [!example] Example 2.13 - Determine if the following are divisible by 7.
>
> 1. 35
> 2. 82
> 3. 623
> 4. 1239

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> Double the units digit and subtract it from the number formed by the remaining digits. Repeat as needed.
>
> 1. $35 \to 3-2(5)=-7$
> 2. $82 \to 8-2(2)=4$
> 3. $623 \to 62-2(3)=56$
> 4. $1239 \to 123-2(9)=105 \to 10-2(5)=0$
>
> Of these results, $-7$, $56$, and $0$ are multiples of $7$.

---

#### Divisibility by 8

> [!note]
> An integer is divisible by 8 if the number formed by its last three digits is divisible by 8. The earlier digits contribute multiples of 1000, which is divisible by 8.
>
> Alternatively, divide by 2 three times and see if the result is an integer.
>
> For example, 5312 is divisible by 8 because $312 = 8 \times 39$.

> [!example] Example 2.14 - Determine if the following are divisible by 8.
>
> 1. 56
> 2. 124
> 3. 2312
> 4. 12020

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. No}}$
>
> Check the last three digits, using the whole number if it has fewer than three digits. We have $56=8\cdot7$ and $312=8\cdot39$. The other two leave a remainder of $4$, since $124=8\cdot15+4$ and $020=20=8\cdot2+4$.

---

#### Divisibility by 9

> [!note]
> An integer is divisible by 9 if the sum of its digits is divisible by 9.
>
> For example, $7 + 2 + 9 = 18$, so 729 is divisible by 9.

Let $\overline{abc}$ be the three-digit number with digits $a$, $b$, and $c$.

$$
\begin{aligned}
\overline{abc} &= 100a + 10b + c \\
               &= (99 + 1)a + (9 + 1)b + c \\
               &= 99a + a + 9b + b + c \\
               &= (99a + 9b) + (a + b + c).
\end{aligned}
$$

Since $99a + 9b$ is always a multiple of $9$, the number $\overline{abc}$ is divisible by $9$ exactly when its digit sum $a + b + c$ is divisible by $9$.

> [!example] Example 2.15 - Determine if the following are divisible by 9.
>
> 1. 81
> 2. 123
> 3. 702
> 4. 12048

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. No}}$
>
> The digit sums are $8+1=9$, $1+2+3=6$, $7+0+2=9$, and $1+2+0+4+8=15$. Only the first and third sums are multiples of $9$.

---

#### Divisibility by 10

> [!note]
> An integer is divisible by 10 if its units digit is 0. Every multiple of 10 ends in 0.

> [!example] Example 2.16 - Determine if the following are divisible by 10.
>
> 1. 70
> 2. 105
> 3. 1000
> 4. 12038909870981742309187920348659012387405619230

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> The units digits are $0$, $5$, $0$, and $0$. A multiple of $10$ must end in $0$.

---

#### Divisibility by 11

> [!note]
> Starting at the left, alternate between adding and subtracting the digits. The integer is divisible by 11 if the result is a multiple of 11, including 0.
>
> For example, $2 - 7 + 2 - 8 = -11$, so 2728 is divisible by 11.

Why does this rule work? Powers of 10 are always $\pm 1$ away from being a multiple of 11.

Let $\overline{abcd}$ be the four-digit number with digits $a$, $b$, $c$, and $d$.

$$
\begin{aligned}
\overline{abcd} &= 1000a + 100b + 10c + d \\
                &= (1001 - 1)a + (99 + 1)b + (11 - 1)c + d \\
                &= 11(91a + 9b + c) + (-a + b - c + d).
\end{aligned}
$$

The first term is a multiple of $11$. That leaves the alternating digit sum $-a + b - c + d$. The original number is divisible by $11$ exactly when this sum is a multiple of $11$, including $0$.

You can start with a plus sign at either end. Reversing every sign just negates the sum, which preserves divisibility by $11$.

> [!example] Example 2.17 - Determine if the following are divisible by 11.
>
> 1. 44
> 2. 123
> 3. 121
> 4. 2728

> [!success]- Solution
> $\boxed{\text{1. Yes}\quad\text{2. No}\quad\text{3. Yes}\quad\text{4. Yes}}$
>
> The alternating digit sums are $4-4=0$, $1-2+3=2$, $1-2+1=0$, and $2-7+2-8=-11$. Both $0$ and $-11$ are multiples of $11$, but $2$ is not.

---

## 3. Least Common Multiple and Greatest Common Divisor

---

> [!note] **<u>Common Divisor/Factor</u>**
> A common divisor/factor of a group of integers is an integer that is a factor/divisor of every integer in that group.

E.g. 2 is a common divisor for {2, 888, 16, 9238742987992}

> [!example] Example 3.1
> Find all positive common divisors of 14 and 42.

> [!success]- Solution
> The common positive divisors are $\boxed{1,\ 2,\ 7,\ 14}$.
>
> - The positive divisors of $14$ are $1, 2, 7, 14$.
> - The positive divisors of $42$ are $1, 2, 3, 6, 7, 14, 21, 42$.
>
> The common divisors are the numbers that appear in both lists are {1, 2, 7, 14}.

---

> [!example] Example 3.2
> Kaden places 18 gingerbread cookies in several green baskets and 24 candy canes in some red baskets. Each basket contains the same count of individual sweet treats such that each basket has the largest amount of treats possible.
>
> 1.  How many sweet treats are in each basket?
> 2.  How many green baskets were used?
> 3.  How many red baskets were used?

> [!success]- Solution
>
> 1. $\boxed{6\text{ treats per basket}}$
> 2. $\boxed{3\text{ green baskets}}$
> 3. $\boxed{4\text{ red baskets}}$
>
> The number of treats per basket must divide both $18$ and $24$ evenly.
>
> - **Factors of 18:** $1, 2, 3, 6, 9, 18$
> - **Factors of 24:** $1, 2, 3, 4, 6, 8, 12, 24$
> - **Common factors:** $1, 2, 3, 6$
>
> To put as many treats as possible in each basket, choose $6$, the greatest common factor.
>
> - **Green baskets:** $18 \div 6 = 3$
> - **Red baskets:** $24 \div 6 = 4$

---

> [!note] **<u>Greatest Common Divisor/Factor, GCD/GCF</u>**
> Of all the common factors of a group of integers, the largest one is called the greatest common factor.

E.g. {12, 18} have common divisors of 1, 2, 3, 6.

> [!example] Example 3.3
> What is GCF(25, 40)?

> [!success]- Solution
> $\boxed{5}$
> 25: 1, 5, 25
> 40: 1, 2, 4, 5, 8, 10, 20, 40
> Largest common number in both lists of factors is 5.

> [!note] Note
> Any common factor will also be a factor of the GCF.

---

> [!example] Example 3.4
> Thomas and Tyler have purchased some pencils from the store. Thomas bought 40 pencils and Tyler bought 24. If pencils come in packages containing the same number of pencils, what is the largest possible number of pencils per package?

> [!success]- Solution
> $\boxed{8}$
> Since the number of pencils in a package must be an integer that divides 40 and 24, we need to find gcd(24, 40).
> 24: 1, 2, 3, 4, 6, 8, 12, 24
> 40: 1, 2, 4, 5, 8, 10, 20, 40
> 8 is the largest number that appears in both lists.

---

Is there a better way to determine the GCF of a group of integers?

There are two primary options. Using prime factorizations and the Euclidean Algorithm.

Rather than writing out all of each numbers factors, we can identify the GCF via the commonalities between each numbers prime factorization!

E.g. Finding the GCF(42, 60)

$$
\begin{aligned}
42 &= 2 \cdot 21 &= 2^1 \cdot 3^1 \cdot 5^0 \cdot 7^1 \\
60 &= 2^2 \cdot 15 &= 2^2 \cdot 3^1 \cdot 5^1 \cdot 7^0
\end{aligned}
$$

The numbers share a $2^1$ and $3^1$, thus their GCF is $2 \cdot 3 = 6$

> [!tip] Tip
> Line up the numbers in each prime factorization in ascending order. This makes it easier to find the overlaps!

> [!example] Example 3.5 - Finding GCF
>
> 1. GCF(12, 20)
> 2. GCF(120, 96)

> [!success]- Solution
>
> 1. $\boxed{2^2 = 4}$
>
> $$
> \begin{align}
>   12 &= 2^2 \cdot 3\\
>   20 &= 2^2 \cdot 5
> \end{align}
> $$
>
> 2. $\boxed{24 = 2^3 \cdot 3}$
>
> $$
> \begin{align}
>   120 &= 2^3 \cdot 3^1 \cdot 5^1\\
>   96 &= 2^5 \cdot 3^1 \cdot 5^0
> \end{align}
> $$
>
> Here there is a common $2^3$ and $3^1$. The product of $8 = 2^3$ and $3$ is 24.

> [!tip] Tip
> You can also think of this as finding the minimum exponent for every prime that appears in any of the prime factorizations.

---

One common use case for finding GCFs is for putting fractions in lowest terms, or simplifying ratios.

Certain word problems can also be solved using the logic of GCFs.

> [!example] Example 3.6
> A real estate agent recommends someone replace their kitchen floor. The floor is $18m \times 24m$, this floor must be covered with square tiles. What is the largest square tile that can completely cover the new floor? How many tiles does it take to cover the floor?

> [!success]- Solution
> Tiles that have dimension $\boxed{6\text{ x }6}m^2$ result in using $\boxed{3\times4 = 12}$ tiles!
> You can then fit 3 rows of tiles with 4 columns each.

---

> [!note] **<u>Common Multiple</u>**
> A multiple of every integer in a group of integers is called a common multiple.

E.g. Find two common multiples of 9 and 24. To find a common multiple, let's enumerate any multiples of 24 and determine if they are divisible by 9.

$24 \rightarrow 42 \rightarrow \boxed{72} \rightarrow 96 \rightarrow 120 \rightarrow \boxed{144}$ 72 and 144 are common multiples of 9 and 24.

---

> [!note] **<u>Least Common Multiple (LCM)</u>**
> The least common multiple of a group of integers is the common multiple that is smallest

> [!example] Example 3.7
> Find the LCM of 8, 12, 14
> List multiples of 14 until we find one that is divisible by 8 and 12.

> [!success]- Solution
> $\boxed{\text{LCM}[8,12,14]=168}$
> 14, 28, 42, 56, 70, 84, 98, 112, 126, 140, 154, **168**
>
> - $(168 \div 8 = 21)$
> - $(168 \div 12 = 14)$
> - $(168 \div 14 = 12)$

> [!note] Every common multiple of a group of integers is a multiple of the LCM

LCMs are useful for finding common denominators for adding and subtracting fractions, and certain word problems.

---

> [!example] Example 3.8
> Two buses leave a particular stop together at 9:00AM. One bus departs every 12 minutes, the other bus departs every 18 minutes. At what time do the buses next leave together?

> [!success]- Solution
> $\boxed{9:36 \text{AM}}$
> This amounts to finding LCM[12, 18]

"When do things next line up" is a good clue to notice when a problem requires finding a LCM.

---

We can also use prime factorizations to find LCMs.

Here we need to pick every prime number with their maximum exponent that appears in each prime factorization.

> [!example] Example 3.9
> Find LCM[9, 15, 24]

> [!success]- Solution
> $\boxed{360}$
>
> $$
> \begin{align*}
> 9 &= 2^0 \times 3^2 \times 5^0\\
> 15 &= 2^0 \times 3^1 \times 5^1\\
> 24 &= 2^3 \times 3^1 \times 5^0\\
> \end{align*}
> $$
>
> 2, 3, 5 are the primes. $2^3$, $3^2$, $5^1$ are the maximum exponents.
>
> A common multiple must have these prime factors with these exponents.
>
> Therefore, LCM[9, 15, 24] = $2^3 \times 3^2 \times 5 = 360$

---

> [!example] Example 3.10
> Suppose we need to buy massive amounts of hamburgers and buns for a week at a restaurant. We notice that buns come in packages containing 36 buns, and burgers come in packages containing 132 burger patties. How many packages of buns and patties do we purchase to ensure we have matching amounts of buns and patties in the smallest amount possible to avoid waste?

> [!success]- Solution
> $$\boxed{11\text{ packages of buns and }3\text{ packages of patties}}$$
>
> This gives **396 buns and 396 patties**.
>
> The matching total must be a multiple of both $36$ and $132$. To find the smallest such total, calculate their **least common multiple**.
>
> **1. Prime factorize both package sizes.**
>
> - Buns: $36 = 2^2 \cdot 3^2$
> - Patties: $132 = 2^2 \cdot 3 \cdot 11$
>
> **2. Take the highest power of each prime.**
>
> $$\operatorname{LCM}(36,132)=2^2 \cdot 3^2 \cdot 11=396$$
>
> **3. Divide by each package size.**
>
> - Bun packages: $396 \div 36 = 11$
> - Patty packages: $396 \div 132 = 3$

---

## 4. Remainders and The Division Theorem

---

Suppose we have 13 cookies and want to split them up into equal groups containing 3 cookies to distribute them fairly. Clearly, we want to divide 13 by 3 but what does the division $\frac{13}{3}$ represent exactly?

Since $13 = 3 \cdot 4 + 1$, we can make four groups containing 3 cookies but have one "left over" cookie we can't distribute fairly without breaking it into equal pieces. In this case gingerbread cookies would be difficult to split evenly, so we will have to just live with four groups of cookies.

> [!note] Definitions
> - 13 is called the **<u>dividend</u>**
> - 3 is the **<u>divisor</u>**
> - 4 is the **<u>quotient</u>**
> - 1 is the **<u>remainder</u>**.

![Cookies|1000](./images/cookiegroups.png)

---

Remember how every integer is either even or odd?

Even integers leave no remainder when divided by 2. Even integers can be written as $2q$ for any integer q.

Odd integers leave a remainder of 1 when divided by 2. Odd integers can be written as $2q + 1$ for any integer q.

We can see there is a repeating pattern to the remainder as we move left or right on the number line.

![oddsevens|1000](./images/oddsandevens.png)

---

Remainders are often used to describe cyclical or repeating behaviour.

> [!example] Example 4.1
> A light switch is currently turned on. Each time the switch is flipped, the light changes from on to off OR from off to on.
>
> 1. If the switch is flipped 20,004 times, will the light be on or off?
> 2. If the switch is flipped 239,987 times, will the light be on or off?

> [!success]- Solution
> $\boxed{\text{1. On}\qquad\text{2. Off}}$
>
> Every pair of flips returns the light to its starting state.
>
> 1. $20{,}004=2\cdot10{,}002$, so the light completes $10{,}002$ pairs of flips and stays on at the end.
> 2. $239{,}987=2\cdot119{,}993+1$, so one extra flip turns the light off.

---

We can also express any integer as a multiple of three plus some remainder:

> [!example] Example 4.2
> For each of the following pairs of dividends and divisors, find the quotient and remainder.
> $$
> \begin{array}{rcl}
> 10 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> 11 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> 12 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> 13 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> 14 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> 15 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> 16 &=& 3 \cdot \underline{\qquad} + \underline{\qquad}\\
> \end{array}
> $$

> [!success]- Solution
> $$
> \boxed{\begin{aligned}
> 10&=3\cdot3+1\\
> 11&=3\cdot3+2\\
> 12&=3\cdot4+0\\
> 13&=3\cdot4+1\\
> 14&=3\cdot4+2\\
> 15&=3\cdot5+0\\
> 16&=3\cdot5+1
> \end{aligned}}
> $$

![triples|1000](./images/tripleremainders.png)

---

> [!example] Example 4.3
> A traffic light cycles from green to yellow to red and then back to green. If the light is currently green, what color will it be after 18,555 color changes?


> [!success]- Solution
> $\boxed{\text{Green}}$
>
> Three changes bring the light back to green (green $\to$ yellow $\to$ red $\to$ green). Since $18{,}555=3\cdot6{,}185+0$, the light completes $6{,}185$ full cycles with no extra changes.

---

We can actually do this for any positive integer divisor! This is called the Division Theorem.

> [!abstract] **<u>The Division Theorem</u>**
> Whenever an integer is divided by a positive integer, there is exactly one pair of integers q and r such that.
> $$a = dq + r, 0 \le r < d$$

---
> [!example] Example 4.4
> Suppose it is 9:00AM and we are using a 24-hour clock. What will the time be in 21,337 minutes?



> [!success]- Solution
> $$\boxed{04:37\text{ AM}}$$
>
> First, let us determine the minutes. Using the Division Theorem,
> $$
> 21337 = 60 \cdot 355 + 37.
> $$
> Therefore, 355 hours and 37 minutes will have passed. Since we
> started at 9:00 AM, the minutes on the clock will be 37.
>
> Next, let us determine the hour. Since there are 24 hours in a
> day, we apply the Division Theorem again:
> $$
> 355 = 24 \cdot 14 + 19.
> $$
> After 14 complete 24-hour cycles, the clock will return to its
> starting hour of 9. We therefore only need to advance the clock
> by the remaining 19 hours.
>
> Advancing the clock by 19 hours is equivalent to moving it
> backwards by 5 hours, since
> $$
> 19 = 24 - 5.
> $$
> Therefore, the hour on the clock will be
> $$
> 9 - 5 = 4.
> $$
> Combining the hour and minutes, the time will be 04:37 (4:37 AM).

---

## 5. The Euclidean Algorithm

Finding prime factorizations is an effective but sometimes time consuming way to find greatest common factors. The Euclidean algorithm is an alternate method that machines and humans can use to compute gcds more quickly in certain situations.

---

The key to this algorithm is the fact that if two numbers a, b have a common divisor d, then d also divides their difference.
Since the gcd is a common divisor the gcd must also divide the difference.
$$
d \mid a \text{ AND } d \mid b \implies d \mid a - b
$$

![divisibility|1000](./images/divisibility.gif)

We will use this fact to make the numbers smaller in the gcd(a, b) part, we can continue applying this property until one of the numbers is zero or they are obvious multiples of each other.

---

> [!note] The Euclidean Algorithm
> gcd(a, b) = gcd(a - b, b) where a > b.

> [!example] Example 5.1
> Find gcd(990, 720)


> [!success]- Solution 5.1
> $$\boxed{90}$$
>
> Subtract the smaller number from the larger one. Keep the smaller number and repeat with the new pair.
> $$
> \begin{aligned}
> \gcd(990,720)&=\gcd(270,720) &&(990-720=270)\\
> &=\gcd(270,450) &&(720-270=450)\\
> &=\gcd(270,180) &&(450-270=180)\\
> &=\gcd(90,180) &&(270-180=90)
> \end{aligned}
> $$
> Since $180=2\cdot90$, the smaller number divides the larger one exactly. We can stop here.

---

We can use the division theorem to cut down on the number of steps. Note that the remainder must also be divisible by the gcd.

> [!note] The Extended Euclidean Algorithm
> Let $a, b$ be integers such that $a = b \cdot q + r, 0 \le r < b$. Then gcd(a, b) = gcd(b, r).

![euclid_alg|1000](./images/euclid-alg2.gif)

---

> [!example] Example 5.2
> Find gcd(2000, 14400)


> [!success]- Solution 5.2
> $$\boxed{400}$$
>
> Divide $14400$ by $2000$, then divide $2000$ by the remainder.
> $$
> \begin{aligned}
> 14400&=7\cdot2000+400\\
> 2000&=5\cdot400+0
> \end{aligned}
> $$
> The second division leaves no remainder, so the last nonzero remainder, $400$, is the GCD.

---
A few facts about LCM and GCFs

The product of two positive integers a and b is equal to the product of their GCF and LCM.
$$
a\cdot b = gcd(a, b)\cdot lcm[a, b]
$$

> [!example] Example 5.3
> The LCM of a pair of positive integers is 450, and the GCD of the numbers is 6. One of the numbers is 18. What is the other number? (MathCounts Question)


> [!success]- Solution 5.3
> $$\boxed{150}$$
>
> Let $n$ be the other integer. The product of the two integers equals the product of their GCD and LCM.
> $$
> \begin{aligned}
> 18n&=6\cdot450\\
> n&=\frac{6\cdot450}{18}\\
> &=\frac{450}{3}\\
> &=150
> \end{aligned}
> $$

---

We can factor out obvious common factors from GCFs and LCMs:
$$
\text{For any positive integers a, b, c,}\\\\
gcd(ac, bc) = c\cdot gcd(a, b)\\\\
lcm[ac, bc] = c \cdot lcm[a, b]
$$

> [!example] Example 5.4
> Find gcd(800, 1800)
> Find lcm[800, 1800]


> [!success]- Solution 5.4
> $$
> \begin{array}{ll}
> \text{1)}\ \boxed{200} & \text{2)}\ \boxed{7200}
> \end{array}
> $$
>
> **1)** Factor out $100$ from both numbers. Since $18=2\cdot8+2$, we can replace $18$ with the remainder $2$.
> $$
> \begin{aligned}
> \gcd(800,1800)&=100\cdot\gcd(8,18)\\
> &=100\cdot\gcd(8,2)\\
> &=100\cdot2\\
> &=200
> \end{aligned}
> $$
>
> **2)** Factor out $100$ again. From part 1, $\gcd(8,18)=2$, so we can divide the product of $8$ and $18$ by $2$ to find their LCM.
> $$
> \begin{aligned}
> \operatorname{lcm}[800,1800]&=100\cdot\operatorname{lcm}[8,18]\\
> &=100\cdot\frac{8\cdot18}{2}\\
> &=100\cdot72\\
> &=7200
> \end{aligned}
> $$

---
