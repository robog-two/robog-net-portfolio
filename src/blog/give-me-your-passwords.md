---
title: Give Me Your Passwords?
layout: blog.liquid
date: 2026-12-05
tags:
  - post
description: yes
---

I wanted an easy way to share passwords for your accounts, like Netflix, with your family and friends. So I wrote an app with my team in Software Engineering class, but then I realized: Why should anyone trust me with their passwords? How do I keep them secure?

Take a secure enterprise app like Microsoft Teams.

Logging in probably seems frustrating: You have to enter code numbers, click links in your email, and tap “Yes” on your phone, all on top of remembering your actual username and password.

Why is it like this?

As it turns out, it's pretty complicated to solve the following two problems:

How do I know that you are you?  
Why can you see your passwords when I cannot?

This project uses software engineering principles, encryption techniques, and a relational database to demonstrate an application that uses modern security techniques to keep your password data safe.

![Entity relationship diagram of the SubSeer database](./media/give-me-your-passwords/entity-relationship-diagram.png)

## What Are These Giant Rainbow Squares?

The diagram above is called an "Entity Relationship" diagram, which describes all of the "things" that are in a database, and all of the ways that they work together. In this diagram, each "thing" gets its own table in the database (you could imagine these are similar to spreadsheet files in Excel, they each have some unlimited numbered rows, and they have columns with names and formats like money values, dates, or descriptions).

For example, take a look at the orange table in the left side of the *User Management* section, the *user_by_username* table.

This table includes the username of all users. For example, my username is "sam_sub_seer", so here is my row in that table:

![Query result: select * from user_by_username where username="sam_sub_seer" returns username sam_sub_seer, user_id 1](./media/give-me-your-passwords/user-by-username-query.png)

You might also notice the odd looking arrows on the end of the different lines. These are called crows foot diagrams, and they represent the cardinality of the relation between two tables. For example, each row of the ***user_by_username*** table may only be associated with exactly one user, and each user must always have exactly one username. ***user_by_email*** is different, because before users verify their email, the user is associated with zero emails.

## The Part of the Show Where I Try to Steal Your Passwords

It's so easy! All I have to do is print out the passwords table and all your passwords will be mine! :)

![Query result: select * from user_vault_access limit 3, showing very long encrypted_service_password numbers](./media/give-me-your-passwords/user-vault-access-query.png)

It looks like these passwords are super long, strange numbers. Maybe these people are just very secure?

![Confirm Your Password dialog showing the decrypted password 1234hello](./media/give-me-your-passwords/decrypted-password-dialog.png)

Apparently not. No passwords for me!

So what's going on here? In most cases, the data stored in a database, just like an excel spreadsheet, is the actual data. However, for an app like SubSeer where being able to see the data means that I have your private information, it's important to use *encryption at rest*.

This means that when the data is "resting" i.e. sitting in the database, it is encrypted. The process of encryption takes a piece of information (1234hello) and turns it into a series of random, incomprehensible numbers (114236...). What's important about encryption is that, with a special number called a *key*, (much like a key opens a lock) we can turn those incomprehensible numbers back into the original secret data.

This is exactly what SubSeer (and most password managers) do to protect your data. In this case, the key is actually based on your account password. This is why you have to type that password in before viewing any particular login details in a household.

This is also why you see two lines going to the *user_vault_access* table. Each credential must be encrypted with your user's key, yet everyone has a different key. So, passwords are encrypted several times per credential, once per user.

![Login history table listing when, IP address, browser and session status](./media/give-me-your-passwords/login-history.png)

## Why Encryption is Not Enough

At first glance, encryption probably seems good enough to protect your data. The only problem is that while *you in particular* use a strong password that you change often and only use in one place—you do, don't you?—most people do not. So, if the only thing protecting your passwords is this string of numbers, and the only thing protecting that string of numbers is "1234hello", hackers are able to check a couple hundred common passwords and could compromise all of your accounts stored in SubSeer. That's bad!

So, to bring the security of this silly hobby app up to the quality of huge enterprise products like Microsoft, I had to add a couple of extras.

The core idea behind all of them is a *session*. You could imagine sessions like object permanence for computers. Without sessions, when you play peek-a-boo by refreshing your browser tab, the computer really thinks you disappeared and came back! With sessions, it realizes that you have a familiar face, and you were there before so this must be you again. It remembers who is doing what, even when they leave and come back.

This is important to, for example, keep a running log of who accesses credentials within the app. You can find who's account, and even from what specific device, accessed your Netflix details. (Hopefully you!)

![Password Access History table listing who, account and when](./media/give-me-your-passwords/password-access-history.png)

It's also important because it makes even poor encryption *much stronger*. When using sessions, the system applies limits on how often, how quickly, and how easily you can log in.

Your session begins when the login form opens. You are given a nonce (number used once, cryptographers are very creative as you can tell) which is submitted alongside your username and password. So, if a hacker tries to simply replay your login request, it fails. Only the first time logging in will actually grant you access to your account.

Additionally, sessions store what computer and where you access your account. If the system notices that you are using a different computer, or logging in from a different location, it can deploy a harder challenge than simply your username and password. In SubSeer, you receive an email which serves as a second step to confirm you are who you say you are.

That's why the diagram on the left is so huge. It's only with all of these pieces together, sessions, encryption, and email checks, that your passwords are truly safe.

Thank you!

[GitHub](https://github.com/robog-two/subseer) [Live Site](https://subseer.robog.net/)


*Thanks to these people for helping write the code:*
*Andrew Kaiser, Dena Chen, Rhys Maryn and Blake Beeler.*

*Additionally I would like to thank Drs. Ali Erkan and Venkata Govindarajan for the Databases & SWE class curriculum.*
