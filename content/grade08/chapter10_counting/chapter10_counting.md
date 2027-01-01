---
title: "Chapter 10 — Counting"
---

<div class="pdf-buttons">
  <a class="pdf-button pdf-complete" href="../../pdfs/grade08/chapter10_counting/chapter10-complete.pdf">
    PDF — With Solutions
  </a>
  <a class="pdf-button pdf-student" href="../../pdfs/grade08/chapter10_counting/chapter10-student.pdf">
    PDF — Without Solutions
  </a>
</div>

# Counting

---

## Counting Lists Of Integers/Numbers

---

Sometimes we refer to positive integers as **<u>counting numbers</u>** because we are interested in counting things around us.

How many stars are in the sky?
How many toonies are in my pocket?
How many minutes until my doctors appointment?

---

> [!example] Example 1
> How many numbers are in the list: {1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18}?

> [!success]- Solution
> $\boxed{18}$
> Clearly there are 18, The "one by one" counting has been done for us since it is just a list of counting numbers.

---

One common problem solving technique in math involves transforming a problem that we don't necessarily understand into one that we do.

How can we transform the following list into counting numbers starting from one?

> [!example] Example 2
> How many numbers are in the list: {7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29}? How many integers are there between 7 and 29 inclusive?

> [!success]- Solution
> $\boxed{23}$
> Notice that if we subtract six from every number in the set we are left with:
> {1, 2, 3, ..., 22, 23}
> So there are 23 numbers in the list, we transformed the list into one we already knew how to count, a list of counting numbers.

---

> [!example] Example 3
> Can we find a formula for counting the number of integers between arbitrary integers $a$ and $b$?
> i.e. How many integers are in the list: $$\{a, a + 1, a + 2, \ldots, b - 1, b\}$$

> [!success]- Solution
> $\boxed{b - a + 1}$
>
> - {a, a + 1, a + 2, ..., b - 1, b}. Can we convert this back to {1, 2, 3, ...}? What do we have to subtract from a to get the first element of the list to be one?
> - $a - x = 1 \implies x = a - 1$, Let's subtract $(a - 1)$ from every element of the list
> - {a - (a - 1), a + 1 - (a - 1), ..., b - (a - 1)}
> - {1 , 2, ..., b - a + 1)}
> - The starting number is 1, ending number is $b - a + 1$, therefore there are b - a + 1 integers between a and b.

---

In the previous examples we have been counting BOTH endpoints. Sometimes we will only include one, or neither. Often in computer programming one endpoint will be excluded.

| Endpoints        | Integers counted |   Count |
| ---------------- | ---------------- | ------: |
| Include both     | $a\le n\le b$    | $b-a+1$ |
| Include only $a$ | $a\le n<b$       |   $b-a$ |
| Include only $b$ | $a<n\le b$       |   $b-a$ |
| Exclude both     | $a<n<b$          | $b-a-1$ |

> [!example] Example 4
>
> 1. A teacher reserves seats numbered $4$ through $9$ for a field trip. How many seats does she reserve?
> 2. A skating program accepts children who are at least $8$ years old but younger than $13$. How many different whole-number ages are eligible?
> 3. A library runs a reading challenge every day after July $10$ and before July $18$. How many days does the challenge last?

> [!success]- Solution
>
> 1. $\boxed{6\text{ seats}}$ — Seats $4$ and $9$ are both reserved. Count $4,5,6,7,8,9$.
> 2. $\boxed{5\text{ ages}}$ — An $8$-year-old can join, and a $13$-year-old is too old. Here we include the lower endpoint only, so we have $13 - 8 = 5$ possible ages that are eligible.
> 3. $\boxed{7\text{ days}}$ — The challenge starts on July $11$ and ends on July $17$. Count $18 - 10 - 1 = 7$ days.

---

This kind of counting problem helps me understand and avoid a certain type of error in programming called "off by one" errors when working with loops.

Loops involve telling a computer to repeat some action many times.

The following code is intended to find the sum of the first ten positive integers. How many times does the loop repeat? On top is the Python programming language, on the bottom is Javascript. Only one is correct!

```python
sum = 0
for i in range(1, 10):
    sum = sum + i
print(sum)
```

```javascript
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log(sum);
```

---

> [!example] Example 5
> How many numbers are there in the following list?
> $$\{3\frac23,\, 4\frac13,\, 5,\, 5\frac23,\, \ldots,\, 26\frac13, 27\}$$
> In this question we must also note that the "step" between each subsequent number is NOT one!

> [!success]- Solution
> $\boxed{36}$
> First let's multiply everything in the list by 3.
>
> $$
> \begin{aligned}
> &\{3\frac23, 4\frac13, 5, 5\frac23, \ldots, 26\frac13, 27\}\times 3\\
> &\{11, 13, 15, 17, \ldots, 79, 81\}+1\\
> &\{12, 14, 16, 18, \ldots, 80, 82\}\div 2\\
> &\{6, 7, 8, 9, \ldots, 40, 41\}-5 \rightarrow \text{ can stop here, we have steps of one!}\\
> &\{1, 2, 3, 4, \ldots, 35, 36\}
> \end{aligned}
> $$
>
> We are including both end points, therefore we have 41 - 6 + 1 = 36 numbers in the original list.

---

## The Addition Principle, Venn Diagrams, Principle of Inclusion-Exclusion

---

> [!note] **<u>Addition Principle</u>**
> The Addition Principle states that if one event can occur in $m$ ways and another event can occur in $n$ ways, and the events are mutually exclusive, then there are $m+n$ ways for either event to occur.

> [!note] **<u>Mutually Exclusive</u>**
> Events are mutually exclusive if the events cannot occur simultaneously.

> [!example] Example 6
> A college student is trying to decide what class to take on a Friday. There are 5 Math classes they could take, or 3 chemistry classes or 2 history classes. Every class occurs at the same time so they can only take one class. How many choices are there?

> [!success]- Solution
> $\boxed{10\text{ choices}}$
>
> Since the student can only pick one class, each class is a mutually exclusive choice, so we use the **addition principle** and add the choices from the three subjects.
>
> $$5+3+2=10.$$

---

We cannot always blindly add like the above class selection example as some events do occur simultaneously!

---

> [!example] Example 7
> At Brown High School, there are 12 players on the basketball team. All of the players are taking at least one foreign language class. The school offers only Spanish and French as its foreign language classes. 8 of the players are taking Spanish and 5 of the players are taking both languages. How many players are taking French?

> [!TIP]
> We can make questions like this more straightforward with **<u>Venn Diagrams</u>**. These help us count things that can occur in two or more overlapping groups. Let's fill in the following Diagram:

![Venn](./images/VennDiagramNotes.png)

> [!success]- Solution
> $\boxed{9}$
> ![ex10_7|500](./images/ex10_7.png)

---

> [!note] Note
> Venn Diagrams are visualizations of a counting principle called the **Principle of Inclusion-Exclusion**. This is a counting technique that can be used to count things in the union of two or more sets/categories.

For two sets A and B, the number of elements in the union of A and B is given by:
$$|A \cup B| = |A| + |B| - |A \cap B|$$

For three sets A, B, and C, the number of elements in the union of A, B, and C is given by:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$$

---

Let's see what happens when there are three overlapping events:

> [!example] Example 8
> At the Gooddog Obedience School, dogs can learn to do three tricks: sit, stay, and roll over. Of the dogs at the school:
>
> 50 dogs can sit
> 17 dogs can sit and stay
> 29 dogs can stay
> 12 dogs can stay and roll over
> 34 dogs can roll over
> 18 dogs can sit and roll over
> 9 dogs can do all three
> 9 dogs can do none
>
> 1.  How many dogs are there in the school?
> 2.  How many dogs can do exactly two tricks?
>
> ![DogVenn](./images/TripleVennDog.png)

> [!success]- Solution
>
> 1. $\boxed{84}$
> 2. $\boxed{20}$
>    ![ex10_8](./images/ex10_8.png)
> 3. Add up all the numbers in a unique portion of the Venn Diagram. $9 + 9 + 13 + 9 + 3 + 8 + 9 + 24 = 84$
> 4. Add up the numbers in each section of the diagram where there are two overlapping circles but not all three in the middle, these are the orange numbers in the diagram. $8 + 9 + 3 = 20$

---

### The Multiplication Principle, Principle of Counting

> [!example] Example 9
> A Minecraft player wants to build a house using one type of wood for the walls and one type of stone for the roof.
> Suppose this player has access to Oak, Birch or Spruce wood for the walls. Granite and Diorite for the walls. How many ways are there to pair a wood and stone together to build a house?

> [!success]- Solution
> $\boxed{6}$
> Let's make a tree diagram to visualize the wall/roof pairings.
>
> ![TreeDiagram](./images/treediagram.png)
>
> From the diagram we enumerate all the possible pairings: {OG, OD, BD, BG, SD, SG}. There are $\boxed{6}$ ways to make a house from these choices.
>
> We can think of each choice as an event or experiment, since there were 3 choices for the wood and 2 choices for the roof there are $$3 \cdot 2 = 6$$ choices to make the house.

---

> [!note] Note
> For a sequence of **<u>independent events</u>** we use multiplication to count the possibilities.
>
> This is called the **<u>principle of counting</u>**.
>
> Independent events occur when one event does not affect the probability of another event occurring.

> [!example] Example 10
> A student government consisting of 3 freshmen, 4 sophomores, 5 juniors, and 2 seniors is to be chosen. A council must be chosen such that a person from each grade group is a part of the council. How many possible councils can be made?

> [!success]- Solution
> $\boxed{120\text{ councils}}$
>
> Assume the council has exactly one representative from each grade. There are $3$ choices for the freshman, $4$ for the sophomore, $5$ for the junior, and $2$ for the senior.
>
> Every choice from one grade can be paired with any choice from each of the other grades. By the multiplication principle, there are
>
> $$3\cdot4\cdot5\cdot2=120\text{ possible councils}.$$

---

> [!note] Note
> We can also use the principle of counting for counting sequences of **<u>dependent events</u>**.
>
> Dependent events do affect the probability of the following events from occurring.

> [!example] Example 11
> How many four digit positive integers exist that have no repeated digits? Note that a positive integer cannot start with a zero!

> [!success]- Solution
> $\boxed{4,536}$
>
> Fill the four positions from left to right.
>
> 1. **Thousands digit** — Choose from $1$ through $9$, giving $9$ choices.
> 2. **Hundreds digit** — Any digit except the one already used is available. This includes $0$, giving $9$ choices.
> 3. **Tens digit** — Two digits have been used, leaving $8$ choices.
> 4. **Ones digit** — Three digits have been used, leaving $7$ choices.
>
> Multiply the number of choices for each position.
>
> $$9\cdot9\cdot8\cdot7=4,536.$$

---

## Permutations and Factorials

---

We are often interested in counting how many ways we can arrange objects in a line.

We can use the principle of counting to count such arrangements.

> [!example] Example 12
> How many ways are there to arrange 4 different books on a shelf?

> [!success]- Solution
> $\boxed{24}$
> There are 4 positions on the shelf in which to put a book.
> There are 4 choices where we can place the first book. This removes one position for the next book we choose to place. Meaning these choices are dependent events!
> There are 3 choices where we place the second book.
> There are 2 choices for the third book.
> Finally, there is no choice of where to place the last book. So this gets a count of 1.
> Thus there are $4\times3\times\times1 = 24$ possible arrangements of the book.
> We can also visualize these choices with a decision tree.
> ![ex10_12](./images/ex10_12.png)

---

> [!example] Example 13
> In the 2026 Milano Winter Olympics, 12 different countries participated in the men's ice hockey tournament. At the Olympics one team is awarded a gold medal, one team a silver medal, and finally one team a bronze medal. How many different ways are there to select the three medalist countries?

> [!success]- Solution
> $\boxed{1320}$
> Let's use the principle of counting where the selection of each medalist is a dependent event.
> There are 12 choices of the gold medal.
> One the gold medal winner has been selected, there are 11 choices for the silver medal.
> Once both the gold and silver are selected, there are 10 choices for the bronze medal.
> Therefore, there are $12 \times 11 \times 10 = 1320$ different ways the medalists could have been selected.

---

These kinds of arrangement problems occur so frequently we have come up with ostentatious terminology for them.

> [!note] **<u>Permutation</u>**
> A permutation is an ordered selection of objects from a larger group where the order in which we pick them matters.

---

> [!note] **<u>Factorial</u>**
> The factorial of a non-negative integer n is the product of all integers from 1 to n.
> We usually denote with an exclamation point like so: $$n!$$
> Factorials represent the number of ways we can arrange n unique objects in a line.

> [!example] Example 14
> What is 5!

> [!success]- Solution
> $\boxed{120}$
> $5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$

---

Factorials have a beautiful recursive property.

> [!note] **<u>Recursive</u>**
> Something is recursive if it is self-referential.
> ![droste|300](./images/droste_effect.jpg)
> The above image is an example of the Droste effect where a picture contains a smaller copy of the whole picture.
>
> "Inception" memes were also born of this idea. A movie about dreams within dreams within dreams within....etc
>
> Fractals are also recursive. One famous example is the Sierpinski triangle
>
> ![Sierpinski|300](./images/sierpinski.jpg)

---

> [!note] The recursive property of factorials
>
> $$
> \begin{aligned}
> n! &= n \times \big((n-1)\times(n-2)\times \dots \times 2 \times 1 \big)\\
> n! &= n \times (n - 1)!
> \end{aligned}
> $$

When simplifying quotients of factorials, we often encounter a cancellation cornucopia, allowing seemingly cumbersome expressions to be reduced with remarkable ease.

> [!example] Example 15
>
> 1. Evaluate $\frac{10!}{9!}$
> 2. Evaluate $2 \times \frac{7!}{4!3!}$
> 3. Find n if: $2^5 \cdot 3^2 \cdot n = 8!$

> [!success]- Solution
>
> 1. $\boxed{10}$
> 2. $\boxed{70}$
> 3. $\boxed{n=140}$
>
> **1.** Write $10!$ as $10\cdot9!$. The ratio $\frac{9!}{9!}$ is $1$.
>
> $$\frac{10!}{9!}=\frac{10\cdot9!}{9!}=10.$$
>
> **2.** Write $7!$ as $7\cdot6\cdot5\cdot4!$ and use $3!=6$.
>
> $$2\cdot\frac{7!}{4!3!}=2\cdot\frac{7\cdot6\cdot5\cdot4!}{4!\cdot6}=2\cdot7\cdot5=70.$$
>
> **3.** Prime factorize $8!$. The factors $2,4,6,8$ contribute a total of seven factors of $2$. The factors $3$ and $6$ contribute two factors of $3$. The remaining prime factors are $5$ and $7$.
>
> $$8!=2^7\cdot3^2\cdot5\cdot7.$$
>
> Divide both sides of the original equation by $2^5\cdot3^2$.
>
> $$n=\frac{2^7\cdot3^2\cdot5\cdot7}{2^5\cdot3^2}=2^2\cdot5\cdot7=140.$$

---

> [!note] What is 0! ???
> If n! is the number of ways to arrange n distinct objects, then 0! is the number of ways to arrange no objects.
> How many ways are there to arrange zero books on a shelf?
> There is only one way! Leave the shelf empty.
>
> Alternatively,  also consider why this is true by looking at the factorial's recursive property.
> $$
> \begin{aligned}
> n! &= n \cdot (n - 1)!\\
> 1! &= 1 \cdot 0!\\
> 1! &= 0!\\
> \implies 0! &= 1.
> \end{aligned}
> $$

---

> [!example] Example 16
> What are the last two digits in the sum of factorials of the first 100 positive integers?

> [!tip]- Hint
> You only need to check the sum of 1!, 2!, ..., 9!. Think about what happens to the final two digits after 9!

> [!success]- Solution
> $\boxed{13}$
>
> Every factorial from $10!$ onward contains $5$ and $10$ as factors. Together with the factor $2$, they give $2\cdot5\cdot10=100$. So each of these factorials ends in $00$ and leaves the last two digits of the sum unchanged.
>
> $$
> \begin{array}{rcrl}
> 1!  &=& 1       \\
> 2!  &=& 2       \\
> 3!  &=& 6       \\
> 4!  &=& 24      \\
> 5!  &=& 120     & \leftarrow \text{First factor of ten}\\
> 6!  &=& 720     \\
> 7!  &=& 5040    \\
> 8!  &=& 40320   \\
> 9!  &=& 362880  \\
> 10! &=& 3628800 & \leftarrow \text{Second factor of ten}
> \end{array}
> $$
>
> The last two digits are $13$.

---

A permutation of objects can be thought of in terms of factorials. They come up so often we use notation for them.
Suppose we want to pick an ordered arrangement of r objects from a larger group of n distinct objects.

The number of r-permutations of a set of n elements is given by:
$${}_nP_r = P(n, r) = n \times (n - 1) \times (n - 2) \cdots (n - r + 1) = \frac{n!}{(n - r)!}$$
You may see ${}_nP_r$ read as "n Permute r"

> [!note] Personally I recommend just using the principle of counting for permutation problems. This formula can be used too much as a crutch and incorrectly.

> [!example] Example 17
>
> 1. How many arrangements are there of the word "MEDICAL".
> 2. How many arrangements are there if we only select 4 letters?

> [!success]- Solution
>
> 1. $\boxed{5,040\text{ arrangements}}$
> 2. $\boxed{840\text{ arrangements}}$
>
> **1.** The seven letters in MEDICAL are distinct. There are $7$ choices for the first position, $6$ for the second, and one fewer choice for each subsequent position.
>
> $$7!=7\cdot6\cdot5\cdot4\cdot3\cdot2\cdot1=5,040.$$
>
> **2.** Fill just four positions. There are still $7$ choices for the first position, then $6$, $5$, and $4$ choices for the remaining positions.
>
> $$7\cdot6\cdot5\cdot4=840.$$

---

### Permutations with Indistinguishable Elements

> [!example] Example 18
> How many distinct arrangements of the word "MOM" are there?

> [!success]- Solution
> $\boxed{3\text{ arrangements}}$
>
> Temporarily label the two M's as $M_1$ and $M_2$. There are $3!=6$ arrangements with these labels. Erasing the labels gives three pairs.
>
> | Arrangements with labels | Arrangement after erasing the labels |
> | ------------------------ | ------------------------------------ |
> | $M_1OM_2$, $M_2OM_1$     | MOM                                  |
> | $M_1M_2O$, $M_2M_1O$     | MMO                                  |
> | $OM_1M_2$, $OM_2M_1$     | OMM                                  |
>
> Each arrangement appears $2!$ times because the two M's can trade places. Divide by $2!$ to count each arrangement once.
>
> $$\frac{3!}{2!}=3.$$

---

"Semaphore" is a system of visual communication in which information is given through the position or arrangements of flags, arms, or other objects. You may notice this being done by air marshallers when taking a plane, for example.

> [!example] Example 19
> How many different signals, each consisting of 9 flags hung in a line, can be made from a set of 4 white flags, 3 red flags, and 2 blue flags if all flags of the same color are identical.

> [!success]- Solution
> $\boxed{1,260\text{ signals}}$
>
> Give each flag a temporary label, so there are $9!$ ways to arrange the labeled flags.
>
> In each signal, the four white flags can trade places in $4!$ ways, the three red flags in $3!$ ways, and the two blue flags in $2!$ ways. Erasing the labels makes all $4!\cdot3!\cdot2!$ of those arrangements look identical. Divide by that factor to count each signal once.
>
> $$\frac{9!}{4!\cdot3!\cdot2!}=\frac{362,880}{24\cdot6\cdot2}=1,260.$$

---

> [!example] Example 20
> You have arranged to meet a friend at a coffee shop five blocks north and eight blocks east of your house.
> Feel free to leave your answer as an expression involving factorials. Otherwise, use a calculator to find the exact count.
>
> 1. Assuming you walk only north and east, how many different routes are possible?
> 2. What if you need to stop and buy a gift at store located 2 blocks north and 2 blocks east on the way?
>    One possible route is shown below as a thick black line.
>    ![ex10_19|300](./images/ex10_20.png)

> [!success]- Solution
>
> 1. $\boxed{1,287\text{ routes}}$
> 2. $\boxed{504\text{ routes through the store}}$
>
> **1.** Each route is a sequence of $13$ steps with $5$ north steps and $8$ east steps. Choose the positions of the $5$ north steps. All remaining steps are east.
>
> $$\binom{13}{5}=\frac{13!}{5!\,8!}=1,287.$$
>
> **2.** From home to the store, take $2$ north steps and $2$ east steps. There are $\binom42=6$ ways to order them.
>
> From the store to the coffee shop, take the remaining $3$ north steps and $6$ east steps. There are $\binom93=84$ ways to order them.
>
> Pair any route to the store with any route from the store to the coffee shop.
>
> $$\binom42\binom93=6\cdot84=504.$$

---

## Combinations

> [!note] Note
> When dealing with problems involving arrangements, we need to consider the importance of order in the problem.

Let's consider order when selecting 3 people from a group of 5 labelled A,B,C,D, and E.

Let's say we need to select a President, Vice-President and Secretary and each selection must be distinct. We want to find how many ways we can do this.

In this case we use the principle of counting.

There are 5 ways to select the President. Once the president is selected, there are 4 ways to select the VP. Finally, there are 3 ways to select the secretary once the P and VP are selected.
Then there are $\boxed{{}_5P_3 = 5 \times 4 \times 3} = 60$, possible ways to choose the 3 people.

---

Continuing on from the previous example...

What if we select a 3 person committee where each person in the committee has equal power and responsibilities?
Suppose at first we initially count the committees in the same manner. Consider the selection of people A, B and C.

![permvscombo|300](./images/permvscombination.png)

All six of the arrangements are the same committee since the order in which they were selected did not matter. Every committee of 3 can be arranged in $3!$ ways. Our original count of 60 is an over-counting by a factor of $3! = 6$. Thus we need to divide 60 by 3!

So there are $\frac{60}{3!} = 10$ possible committees that can be formed.

---

Combinations also occur so often we also have some notation for them. Combinations like below are read like "n choose r".

$$\binom{n}{r} = {}_nC_r = C(n, r)= \frac{n!}{(n - r)!r!}$$

> [!info]
> The large brackets notation is sometimes called a **<u>binomial coefficient</u>**.

> [!note] Note
> Notice how $C(n, r)$ and $P(n, r)$ differ by a factor of $r!$
> $$C(n, r) = \frac{P(n, r)}{r!}$$

---

> [!example] Example 21
> How many ways can Jacob choose 3 out of 8 math classes to take?

> [!success]- Solution
> $\boxed{56\text{ choices}}$
>
> If Jacob picked the classes in order, there would be $8\cdot7\cdot6$ choices. Each group of three classes appears $3!$ times in that count, once for each order in which Jacob could pick the same classes.
>
> Divide by $3!$ to count each group once.
>
> $$\binom83=\frac{8\cdot7\cdot6}{3!}=56.$$

> [!example] Example 22
> A particular committee needs one $7^{\mathrm{th}}$-grader and three $8^{\mathrm{th}}$-graders. If there are four $7^{\mathrm{th}}$-graders and six $8^{\mathrm{th}}$-graders applying to the committee, in how many ways can the committee be filled?

> [!success]- Solution
> There are $\binom{4}{1}=4$ ways to choose the 7th grader for the committee from the four 7th graders and $\binom{6}{3}=20$ ways to choose the three 8th graders for the committee from the six 8th graders, for a total of $4\cdot20=\boxed{80}$ ways the committee can be filled.

---

### Permutation vs Combination

> [!example] Example 23
> Determine whether each situation describes a permutation or combination.
>
> 1. Selecting 4 students from a class of 25 to form a committee.
> 2. Awarding gold, silver, and bronze medals to 3 of 10 competitors.
> 3. Choosing 3 different toppings from 12 available pizza toppings.
> 4. Arranging 5 of 12 different books on a shelf.
> 5. Choosing a president, vice-president, and secretary from 15 students.
> 6. Selecting 4 cards from a standard deck of 52 cards.
> 7. Creating a four-digit PIN using distinct digits.
> 8. Choosing 3 of 10 cities to visit on a vacation.
> 9. Determining the order in which to visit 3 of 10 cities.
> 10. Selecting 5 songs from a collection of 20 songs.
> 11. Creating an ordered playlist of 5 songs from a collection of 20 songs.

> [!success]- Solution
> From $0$ through $10$, the answers are $\boxed{\text{C, P, C, P, P, C, P, C, P, C, P}}$, where C means combination and P means permutation.
>
> | Part | Type        | Reason                                                        |
> | ---- | ----------- | ------------------------------------------------------------- |
> | 1    | Combination | The same four students form the same committee in any order.  |
> | 2    | Permutation | Swapping two medalists changes who receives each medal.       |
> | 3    | Combination | The same three toppings make the same selection in any order. |
> | 4    | Permutation | Swapping two books changes the shelf arrangement.             |
> | 5    | Permutation | Swapping two students changes who holds each office.          |
> | 6    | Combination | The same four cards form the same hand in any order.          |
> | 7    | Permutation | Changing the order of the digits changes the PIN.             |
> | 8    | Combination | Only the choice of cities is being counted.                   |
> | 9    | Permutation | Changing the visit order changes the itinerary.               |
> | 10   | Combination | Only the choice of songs is being counted.                    |
> | 11   | Permutation | Changing the song order changes the playlist.                 |

---

> [!example] Example 24
>
> 1. From a group of 5 young adults and 7 senior citizens, how many different committees consisting of 2 young adults and 3 seniors can be formed?
> 2. What if two of the seniors are feuding and refuse to serve together on the same committee?

> [!success]- Solution
>
> 1. $\boxed{350\text{ committees}}$
> 2. $\boxed{300\text{ committees}}$
>
> **1.** Choose $2$ of the $5$ young adults and $3$ of the $7$ seniors. The order of selection does not change the committee.
>
> $$\binom52\binom73=10\cdot35=350.$$
>
> **2.** Count the committees that include both feuding seniors. Once those two are selected, choose the third senior from the other $5$ and choose any $2$ young adults.
>
> $$\binom52\binom51=10\cdot5=50.$$
>
> Subtract those $50$ committees from the original total. There are $350-50=300$ committees that meet the restriction.

---
