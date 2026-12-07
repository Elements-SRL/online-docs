---
title: "Central Widgets"
description: "The central part of the software can display the acquired data in several formats:"
sidebar:
  order: 4
---

The central part of the software can display the acquired data in several formats:

- Gapfree
- Episodic
- IV Graph
- Event Detection
- Spectrum

Only one of these options can be selected at a time, and only the Expanded channels are shown. Each acquisition modality has some controls on the right side. Most of these controls display a help tooltip by hovering the mouse onto a specific button.

By default the trace for *channel 1* will be Expanded at the startup.

The Gapfree and Episodic tabs contain plots of the data in the time domain while the IV Graph, Event Detection and Spectrum tabs contain online analyses. For this reason, these features are discussed in the dedicated Online Analysis guide <https://elements-ic.com/emcr/#howto>

## Gapfree

![Gapfree](../../../assets/guide/image20.png)

<p class="figure-caption">Figure 15— Gapfree plot</p>

The central window of the Graphical User Interface displays the acquired input current channel (or channels for multichannel devices) and the control voltage in an oscilloscope-like fashion.

The currents are shown as solid lines, while the voltages are dotted lines.

You will be able to interact with the current plot while the cursor is on the left part of the graph and with the voltage when the cursor is on the right.

### Gapfree - controls

- **Zoom** controls:
  - Automatic zoom – using ***zoom*** button
  - Manual increase/decrease – using **+/-** lens buttons. The axis to be zoomed can be chosen. You can decide to zoom only an axis at time, or any desired combination.\
    In case one axis is selected, pressing on **+/-** has the same effect of positioning the cursor (pointer) on such axis, and zooming using the scroll wheel.

- **Recording**: allows to record data for selected channel.

### Recording widget

This panel provides the capability to record data for the selected channel. This widget is available for all the central widgets/plots that supports recording. For *GapFree* there are additional special settings described at the end of this paragraph.

Before proceeding to the actual recording, you may customize some preferences.

In order to start the recording of the selected channel, press the ***REC*** button.

![Recording widget](../../../assets/guide/image21.png)

<p class="figure-caption">Figure 16— Recording widget 1. Miniaturized 2. Settings opened 3. Recording in progress</p>

When the recording is in progress, you can see the live ***recording time*** – moreover the rec button changes to a stop button. The stop button simply ends the recording operation.\
The recording time is not restored, will be restarted on the next iteration. In this way you may know for how long the last iteration lasted before proceeding with a new one.

You can see that, while recording is in progress, you cannot change any settings related to how to save and where to store. Make sure to change these settings before the recording take palace.

Those settings can change between recordings.

- **SAVEPATH:** is the base directory in which all the recordings will be stored, you can change it by clicking the *savepath button* or, in case you would like to provide an explicit path, you can edit the content next to *savepath label* by opening the settings (gear icon).
- **FILENAME:** allows to specify the name of the file to be saved. Special characters are not allowed. The application will refuse `\ / : * ? " < > |` chars in the file name.
- **RECORDINGS:** Opens the folder in which recordings are stored.

For GapFree, *Advanced settings* are provided. You can further customize what is going to be saved.

![Recording widget](../../../assets/guide/image24.png)

<p class="figure-caption">Figure 17— GapFree advanced recording settings.</p>

You can open those settings using the *advanced settings button* or can be found in the **Recordings** menu.

**FILE FORMAT**: Default one is `.abf` – in case multiple options are available they are going to be displayed. For details about this format, consult the appendix.

**DATA OPTIONS:** You might decide what to save; you may not be interested in saving voltage or, instead you’d like to save *full* data.

:::note[Smaller files]
Certain devices have a very high throughput. Since both currents and voltages are saved in the same file by default, the user can choose not to save the voltages (making the files 50% smaller), or to ***downsample*** the voltages (making them practically irrelevant in size but still usable for analysis). To perform *downsampling* you can tune the *decimation factor.*
:::

**DATA SIZE:** you can bound the recording to a certain *time limit -* the recording stops after a certain number of seconds. In case you’d like, at regular interval of time, to split the data across multiple files, you can tune the *split parameter.* Splits can be disabled – downscroll towards 0 to set this value.

:::tip[Example]
**Record for: 10s – Split – 5s** results in 10 seconds of recorded samples divided in two files.
:::

:::note[Unlimited recording]
In order get an unbound recording time – set the ***Unlimited*** special value so that recording won’t stop unless manually halted.
:::

**FILENAME:**

- **Append date**: filename will contain also the date.
- **Project folder**: in case you would like to use the ***Project name*** value specified in the top corner of the Central Plots tab menu, as *folder* in which save the recording. In case folder is not existing, it will be created.

![Recording widget](../../../assets/guide/image26.png)

<p class="figure-caption">Figure 18— Project slug setting.</p>

:::tip[Example]
If you specified `C:/Users/<your-user>/EMCR/` as *savepath* and `example` as filename and the project name is `Untitiled`, the file `example` will be created in `C:/Users/<your-user>/EMCR/UNTITILED/example.abf`
:::

### Scripts

In the EMCR installation folder (default path: `C:\Program Files (x86)\Elements - EMCR`) there’s a `script/abf` folder which contains some simple Matlab and Python scripts that show how to load and plot the data from an `.abf` file.

## Episodic

:::danger[Screenshot missing]
Screenshot to be added.
:::

The central window of the Graphical User Interface displays the acquired input current channel (or channels for multichannel devices) and the control voltage. It’s different from the **Gapfree** because it only shows the different sweeps for the selected **episodic protocol**.

The currents are shown as solid lines, while the voltages are dotted lines.

The start of an episodic protocol will automatically trigger a switch to this tab.

A device always starts in *Gapfree* mode, continuously receiving data, however, when an episodic protocol starts, the episodic data is plotted on screen and when the protocol ends, no more data is sent from the device.

:::note
Don’t worry if the estimated sampling rate drops down to 0, that is the expected behavior and it allows the user to see the result of the performed experiment for as long as he wants.
:::

### Episodic – Controls

They follow the same structure of the *Gapfree* controls providing both the zoom features and the recording one. Manual zoom controls are not available through explicit buttons but, as for other plots, you can always use the cursor axis positioning + scroll wheel.

### Recording

The episodic recordings work the same way as the gap free recordings, with the only exception that the gap free recording properties are ignored.
