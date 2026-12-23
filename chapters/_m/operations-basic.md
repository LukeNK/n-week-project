---
layout: chapter
title: Basic Math Operations
---
<!-- Maybe this requires another chapter about numbers, where we introduce negative number, reciprocals, fractions, decimal, etc... -->

*Operation is an action being done between two numbers. The Author expect you to already familiar with the four basic math operations: addition, subtraction, multiplication, and division. This chapter is not about showing these operations for the first time, but it is about making you comfortable with them. Being comfortable with these operations will help you understand other mathematical concepts a bit faster.*

### Addition and subtraction
**Addition** is the combination of two numbers. The numbers can represent anything but in mathematics, we simply try to make things as general as possible. That is the power of math! It is a tool for others to use. Anyhow, in addition, we just add two magnitude together:
\\[
    1 + 2 = 3
\\]

Now, there are two ways to think about **subtraction**: the first way is just the reduction of something by another. In this case, we have 3 and we are reducing it by 2, so we have 1 remaining:
\\[
    3 - 2 = 1
\\]

Another way to think about subtraction is the manipulation on the number 2 itself. Because $-2 = 0 - 2$, the second way we can think about subtraction it just addtion to a negative number. This way is less intuitive but it is important for you to recognize that it exists; there will be times where you need to turn a chain of minuses into pluses and this will be what you will need to use.
\\[
    3 - 2 = 3 + (-2)
\\]

The **commutative property** allows any two numbers to be added in any order. Assume that we have $a$ and $b$ as placeholders, we will have:
<eq>
    a + b = b + a
</eq>

Note that this property works for subtraction too, as long as you "attach" the negative sign to the number:
\\[
    3 - 2 = 3 + (-2) = (-2) + 3
\\]

The **associative property** allows us to do the addition computation in any order and the result is still the same. Be careful, though, because this only works if you only have additions. We will talk more about a special case of this in the next section
<eq>
    a + (b + c) = (a + b) + c
</eq>

Lastly, the **identity property** shows that any number to add with zero is still zero:
<eq>
    a + 0 = a
</eq>

It is useful when you have **a number subtract by itself** will turn into zero:
<eq>
    a - a = 0
</eq>

### Multiplication and division
**Multiplication** is an instruction to keep adding numbers together:
<eq>
    a \times b = \underbrace{a + a + \ldots + a}_{b\text{ times}}
</eq>

There are a few ways for us to write multiplications, including not writing it at all (just put two variables next to each other):
<eq>
    a \times b = a \cdot b = ab
</eq>

**Division** is then defined as a "reverse" of multiplication:
<eq>
    a \times b = c \Rightarrow c / b = a \text{ or } c / a = b
</eq>

There are also a few ways for us to write division
<eq>
    a / b = a \div b = \frac{a}{b}
</eq>

Just like subtraction and addition, there is a way for us to define division as the multiplication of **reciprocal**.
<eq>
    a / b = a \times\frac{1}{b}
</eq>

The **commutative property** and the **associative property** from addition also applies to multiplication; similarly, as long as you "convert" all divisions operations into multiplications with reciprocal, you can always use these properties.
<eq>
    a \times b = b \times a
</eq>
<eq>
    a \times (b \times c) = (a \times b) \times c
</eq>

Multiplication has one nice interaction with addition through the **distributive property**:
<eq>
    a \times (b + c) = a \times b + a \times c \\
    a \times (b - c) = a \times b - a \times c
</eq>

The **identity property** shows that multiply with one will not chanrge a number:
<eq>
    a \times 1 = a
</eq>

**A negative number** is also just a positive number times negative one:
<eq>
    -a = -1 \times a
</eq>

And **a number divide by itself** is just one:
<eq>
    a / a = 1
</eq>

However, **multiply with zero** will turn a number into zero. That is why as long as you have a zero in your chain of multiplications, you can always put the result as zero:
<eq>
    a \times 0 = 0
</eq>

### Pulling numbers from thin air
A lot of times, you might see your teachers able to pull a random number out of thin air just so that they can use a particular formula. It is just because they have mastered the basic properties listed here in order to do that. However, there are thousands of possible combinations of these theories to do that, so this section will list a few popular ones that you will encouter during those situations. There is a very low chance your math professor is trying to defraud the accountant on your math exam.

One of the first trick you will see is that **adding a number and then immidiately subtract it**. This is because a number minus itself will be zero ($b - b = 0$).
<eq>
    a = a + b - b
</eq>

Let's say we need to have $6-7$ to appear somehow, but we only have 10. We can use this property to create a brainrot out of nowhere. Who would have thought that this equation came from just the number 10?
\\[
    10 = 10 + (6 - 6) + (7 - 7) = (6 - 7) + 10 - 6 + 7 = (6 - 7) + 11
\\]

A similar trick are also used for multiplication, which usually appears as a fraction of **a number divide by itself**:
<eq>
    a = a \times \frac{b}{b}
</eq>

When you have an inconvinient subtraction, you can always **pull the negative out to flip the subtraction**. This is necessary because $a-b \neq b-a$, so you need a different way to create a replacement for the commutative property:
<!-- \\[
    a - b = \frac{-1}{-1} \times a + -1 \times b = -1 \times (\frac{1}{-1}a + b) = -1 \times (b - a)
\\] -->
<eq>
    a - b = -(-a + b) = -(b - a)
</eq>