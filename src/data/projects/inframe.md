---
title: InFrame
tagline: Finds the photos you're in, without uploading anyone's face.
summary: A command-line tool for shared trip albums. Give it a few photos of yourself and it finds every photo you appear in. It runs offline, so no photos or face data leave your computer.
tags: [C++20, OpenCV, CMake]
status: finished
order: 3
featured: true
repo: https://github.com/arabind-meher/InFrame
drawing: photos
---

InFrame uses two pretrained OpenCV models. YuNet finds the faces in each photo, and SFace turns each face into a list of numbers that can be compared with your reference photos. A photo matches when any face in it is similar enough.

It also tags each photo as scenery, solo or group by counting faces. It can copy your matches into a new folder and never changes the original album.

The core library is separate from the command line, so a desktop app can use the same code later. For now it runs on Windows.
