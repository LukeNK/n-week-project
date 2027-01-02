---
layout: draft
title: Simple Harmonic Motion
prerequisites:
    - p-kinematics
    - m-trig-func
---

### Model of a repetitive motion
There are many possible ways to make a repetitive motion with many more types different of movements; however, we can use the sine or consine as the most basic way to mathematically describe them. The primary reason those functions were chosen is that we happened to know a lot about them, so they simple to handle on paper. Furthermore, it is also describe real motions close and consistent enough; if we want to get a more accurate calculations, we can always adjust with the difference, which is easier than coming up with new ways to describe your wave.

<!--
    Graph of a box "object" travelling on a sine wave (don't explicitly say this is a wave)
    Graph x over t
    Shows amplitude, period, and frequency
-->

**Amplitude** is the largest magnitude of our position. It is the furthest place from a resting position. You can also realize that in a motion, the object travels twice the amplitude, so you can always get the total distance travelled divide by two to get the amplitude.

Because this motions repeats after a set amount of time, it is periodic. So a **period** is just how long it takes for the motion to repeat. It turned out that the inverse of period, **frequency**, is also quite useful in a lot of cases. The physical intepretation for frequency is how much the motion can repeat per a unit of time. Taking an example: "every 12 hours" is a period (how long between each time) and "twice a day" is the frequency (how many times in a period of time). The relationship between those two quantities is just a reciprocal between them:
<eq name="Period">
    T = \frac{1}{f}
    <aside>
        $T$ period (time)
        <br>$f$ frequency
    </aside>
</eq>

Therefore, using assumption that a motion can be simplified to a sine or conside wave (simple), and it is periodic (harmonic), we can create a function to describe a position of an object undergoes **simple harmonic motion** (SHM) with:
<eq name="Position">
    x = A\sin(\omega t + \phi)
    <aside>
        $A$ amplitude
        <br>$\omega$ angular frequency
        <br>$t$ time
        <br>$\phi$ phase constant
    </aside>
</eq>

We know that sine fuction only gives out number between -1 and 1, so essentially it is giving the percentage to the highest peak. Therefore, we multiply the result of the sine function by the largest position our motion can acchieve to get the current position.

But the things that we feed into the sine function are a bit scary, but don't worry! The word "frequency" should hint at the fact that it is telling you how many times the motion is going to repeat, and the word "angular" hints at the fact that it will be a ratio. Therefore, **angular frequency** is sort of a "correction" to combine with $t$ in order to get a ratio so that you can feed to the sine function.
<eq name="Angular frequency">
    \omega = 2\pi f = \frac{2\pi}{T}
</eq>

<!--
    Aside graph of sine graph being shifted due to phi
 -->
So far, you can easily plug $\omega$ back into the position equation and realized that all of the time unit has been canceled out nicely. This is a hint for you to check your works: trigonometric functions can only accept and response with dimensionless quantities. In any case, our calculation can only be used when the motion started at $t=0$. Therefore, a second "correction" we will use is the **phase constant**. In simple words, it tells us how much time should gone by before we start our clock — it "shifts" the position graph so that the time can start sooner or later.

### Reference circle
A tool we can use to "skip" over the calculations dealing with SHM is a reference circle. It resembles a unit circle where the x-axis correspond to sine and the amplitude is the radius of the circle. Now, just imagine $\theta = \omega t + \phi$: phi sets the angle when $t=0$ and the angle increases with time. Usually, we will draw the angle at $t=0$ so that you can skip over the consideration of $w$, but you can always add a tiny hint to how the angle will move next.

<!-- Create a basic reference angle with angle at quadron 1, lable x axis (not y),  -->

What if you want to know how long it will take to move from one point to another? Mathematically, you can also consider the following relationship: how long would it take to move to another angle? Because it will take $T$ period to complete a $2\pi$ angle, then that means moving a fraction of the entire circle will take the same fraction of time:
<eq>
    \frac{t}{T} = \frac{\theta \text{ rad}}{2\pi} = \frac{\theta^\circ}{360}
</eq>

Let's consider the extreme points. Equilibrium, extreme highest magnitude, maximum velocity.

### Basic kinematics of SHM
The reference circle was quite useful and it is strongly suggested that you should use it. However, what is the mathematical intuition behind it? Turns out, there are special mathematical operations that, if you have a certain known function, you can use to get from a position equation to a velocity or even acceleration equation. The reverse is also true for our cases. They are called derivative and integral, and they are the reason why we love to use sine and cosine to model our motion.

So if we take the derivative of position, we have **velocity**:
<eq name="Velocity">
    v = A\omega\cos(\omega t + \phi)
</eq>

And the derivative of velocity is **acceleration**:
<eq name="Acceleration">
    a = -A\omega^2\sin(\omega t + \phi)
</eq>