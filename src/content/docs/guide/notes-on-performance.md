---
title: "Notes on performance"
description: "The software is designed to use as little resources as possible."
sidebar:
  order: 7
---

The software is designed to use as little resources as possible.

If you notice that the software performance starts deteriorating (*for example if the estimated sampling rate does not match the selected one*) you could try some of the following tricks to improve the speed of the software.

## Close unnecessary programs

If you’re using a browser, listening to music or using any other program beside EMCR, consider closing them to minimize the number of open processes which the operating system needs to run.

## Remove all the expanded plots

The process of drawing the plots and in general producing the data needed by the plot is computationally demanding. When no data is plotted, the software can stop processing the corresponding data, freeing some resources.

## Close the channels overview

If the Channels Overview is not needed, consider closing its widget, so that the software can stop producing unnecessary data, thus freeing resources.

## Close the measurement overview

Even though the measurement overview could be pretty useful, it can be computationally intensive, especially with multichannel devices. Therefore, keep it closed if you don’t need to continuously monitor the values displayed there.
