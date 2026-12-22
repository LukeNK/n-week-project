---
layout: draft
title: Electricity Introduction
prerequisites:
    - p-mechanical-fwpe
---

### Analogy to gravity
<!-- Use connection with gravity to ease the introduction to electricity, I know I personally struggle with visualizing it ;-; -->

An object with a mass will generate gravitational attraction with another object. Such force will apply over a distance, so no matter how far you are from your crush, there is still an attractive force between both of you. By using that analogy, we can put on a property on objects called **electric charge** as an way to compare objects just like how we compare masses. This quantity is usually denoted with $Q$ and the unit is Coulomb (C).

To calculate the force between two charged object, you will see that the **Coulomb's Law** is awfully similar to gravitational force:
<eq>
    F = \frac{kQ_1Q_2}{r^2}
</eq>

The contant $k$ in SI units has the value of:
<eq>
    k = 8.99 \times 10^9 \text{ N}\cdot\text{m}^2\cdot C^{-2}
</eq>

One important thing to distinguish between gravity and electricity is that the electric charge can be negative and the force between two charged objects can be negative. Because this is the magnitude of the force from one charge to another, you can simply say that a negative force simply point the opposite way (or it becomes a pushing force rather than pulling). It is also important to realize that an object may have no charge, so it may have no electric charge interaction with other charged objects.

The smallest possive amount of charge an object can have is the equivalence of one electron. This is because an object can only gain / lose charge by the transfer of an electron, so we can say that electric charge is **quantized**. This means that the electric charge can only exit in multiples of the **elementary charge** (equal to the charge of one electron):
<eq>
    e = 1.602\times 10^{-19}\text{ C}
</eq>

Note that an electron will have the charge of $-e$ because it has a negative charge.

If we continue to extend this gravity analogy, we will have the equivalence to $\vec{F}=m\vec{g}$, with $q$ is the charge of an object that we are interested in and $\vec{E}$ is the electrical field at that given point.
<eq>
    \vec{F} = q\vec{E}
</eq>

One thing that makes electricity much more confusing than gravity is that we suddenly have to calculate a lot more. In this case, you would not start learning about gravity by knowing how to calculate $g$; however, because the distance varies greatly in electricity<note>compared to gravity where you mostly assume Earth at the equator</note>, you will be introduced the way to calculate the **electrical field** $E$ with the unit as N/C as:
<eq>
    E = k\frac{Q}{r^2}
</eq>

You must also remember to keep track of the direction of the field: by convention, the fields goes from positive to negative. So if your interested object is positive, it will follow the field lines; if your charge if negative, it will move against the field line.
<!-- Illustration of direction -->

### Static electricity
When you rub two objects with different material against each other, friction will create an opportunity for electrons to move between them. This is a form of static electricity because now the object was charged through the **triboelectric effect**. This happens because some material are more willingly to give electrons than others. This is the foundation definition of conductors (objects that easily let electrons move through them) and insulators (objects that hardly let electrons move through them).

Another possible method to charge an object is through **conduction** where you touch two objects to transfer electrons between them. Obviously, this mostly happens between two conductors so that the electrons can actually move. The electrons will move in a way that ensures that they are equally spaced across the two objects because the electrons repulse against each other. Note that now, even when we take the objects apart, they still keep the electrons and making them become charged individually.
<div class="figure">
    <figure>
        <img src="{{ site.url }}/figures/p/2.png">
        <figcaption>Touching two objects to start conducting the electrons</figcaption>
    </figure>
    <figure>
        <img src="{{ site.url }}/figures/p/3.png">
        <figcaption>The electrons are equally distributed</figcaption>
    </figure>
</div>

The third form of static electricity is **induction** which needs a bit more explaination. When one charged object come close to another object, an imbalance of electrons between the different sides of the objects. In this method, the electrons were rearranged inside the object itself in a way to the approaching surface have a negative charge (because opposite charges attract each other).
<div class="figure">
    <figure>
        <img src="{{ site.url }}/figures/p/4.png">
        <figcaption>Induction is when two objects come close but do not touch each other</figcaption>
    </figure>
    <figure>
        <img src="{{ site.url }}/figures/p/5.png">
        <figcaption>One object becomes polarized with two charged ends, even when the net electrons in it is still the same</figcaption>
    </figure>
</div>

The guiding principle to all of the observations above is called the **Law of conservation of electric charge**:
<quote>
    No net electric charge can be created or destroyed.
</quote>

### Electric potential
Let's start with potential energy: we all notice that $E$ depends on your position relative to the charge. So that means that you have energy depends on your position, which is the definition of potential energy! For the introduction level, we will assume that the electrical field is constant, in which case the **electrical potential energy** between two points is:
<eq>
    U = -qEd
</eq>

<!-- Illustration of two plates -->

In that equation, $q$ is the electrical charge of the interested object and $d$ is the displacement between two points. Once again, the Author cannot stress this enough: you will need to keep track of the direction by yourself. The negative sign is there to indicate one important aspect: only different sign charges can attract each other.

Such quantity is quite useful, but we can generalize it further! This is where the **potential difference** comes in handy: it shows you the potential at a point. This is also known as **voltage** with the unit volt:
<eq>
    V = \frac{U}{q} = -Ed
</eq>

If you multiply the potential by the interested charge, you will have the potential energy. Usually, the SI unit for energy is joule, but it is too big for electricity. Therefore, we use the unit electro volt (eV), which is defined as the energy of an electron with the potential difference of 1 V.
<eq>
    U = qV
</eq>
<eq>
    1\text{ eV} = 1.6 \times 10^{-19} \text{ J}
</eq>

To warp thing up:
- electric charge is a property of an object, so it is object-specific;
- electrical field and voltage tell you the information of a position relative to a charge, so it is location-specific; and
- electrical potential energy tells how much energy an object have at a specific location, so it is both object- and location-specific.

One last thing for this introductory chapter: electricity in circuits is mostly about creating a potential difference, which is just creating a "cliff" for the potential energy to convert into something else. Therefore, the electric charge electricity is the equivalence of mass in gravity. So a hydro dam to convert water's gravitational potential energy into electricity to "lift" the electric charges and create a potential difference. That potential difference will then "fall" down an electric "dam" to turn the electrical potential energy into a different form of energy.