---
layout: draft
title: Electric Current
prerequisites:
    - p-electric-intro
---

<!-- Electricity physics is built around harvesting it to get energy. This unfortunately makes electricity a bit difficult because most of modern lessons are built around circuits and current. When you start learning about gravity, it takes a while before your teachers actually show you how to harvest that energy but here we immidiately turn into that — you would learn how one object can generate energy at most. Electricity is like making a student learning how one object can have energy, then immidiately jump to how a dam (which basically use gravity with a bunch of water molecules) can make energy. It also does not help when magnetism is also a part of electricity.-->

### Current
After learning about how a single charge can generate energy, let's use the same principle to apply to a bunch of charges. Just like how dropping one cup of water generate very little energy but a stream of river can make a lot of energy, a current of charges can be used to make / store a lot of energy.

However, we need something that is substaintial. Of course, we can easy drop 1 kg of sand to get the same energy as 1 kg of water, but one of them are easier to transport and move around than the other. It is similar in electricity: we realized that it is easier to move the electrons around in a material, so our electrical principles are about the motion of electrons. Of course, there are a lot of reasons for why making electricity based on electrons movement is a good idea but they are out of scope for this chapter.

So in simple words, a **current** is a flow of electrons, continuously and consistently move through _something_. The way to measure a current is to measure the amount of things that move through a point in a period of time. Therefore, the unit of current is defined as ampere, which is the equivalent of 1 coulomb per second.
<eq>
    I = q/t
</eq>

Now we can start seeing how voltage can ties things together in electricity. Because current tells you how many charges that pass through a point and voltage tells you how much energy per charge at that point, multiply them together can give you the amount of energy per time unit that will be created because of a current. This is the basis of **Watt's Law** to calculate power:
<eq>
    P = IV
</eq>

### Circuit
A complete circuit is simply a loop of charges flowing around. This is one of the important idea of electrical circuits: the charge must be able to go back to where it started in order to create a sustainable flow. If the charges cannot come back to where it started, eventually you will run out of charges to create power!

<eq>
    R = V / I
</eq>

Extention of Watt's Law:
    P = IV = I^2 R = \frac{V^2}{R}

Note that in a circuit, the voltage is the potential difference between two points, while current the amount of charges that pass through one particular point. Furthermore, current is "dependent" on the voltage and the resistance. In a close circuit, the energy does not come from a component "eating" a charge but rather slowing the charge down to get its kinetic energy.

### Resistance: series and parallel

### Kirchhoff's rules