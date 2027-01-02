---
layout: draft
title: Series to Functions
prerequisites:
    - m-series
---

### Power series
A **power series** is a series that we happen to have a lot of information about it. Note that despite it looks like it, the variable $x$ would not be changing across each term in the series (which something that we are probably used to).
<eq name="Power series">
    \sum c_n (x-a)^n
</eq>

A power series has an interval of convergence where the series converges if $x$ is within it. So the half the length of that interval will be the **radius of convergence**. We also happen to know that $a$ is the **centre of convergence**.

### Representing a function with power series
Once upon a time, a student look at the sum of a geometric series formula. They saw it awfully resembles the power series and thought about it for a while. If we happen to know about the sum of a geometric series (with the restriction $|x| < 1$), we can equate that sum to a function and by the transitive property, the function is equal to the geometric series itself!
<eq name="Geometric series">
    \sum_{n=0}^\infty x^n = \frac{1}{1 - x}
    <aside>
        $x = r$<br>
        $|r| < 1$
    </aside>
</eq>
\\[
    f(x) = \frac{1}{1 - x} = \sum_{n=0}^\infty x^n
\\]

### Taylor series and Maclaurin series