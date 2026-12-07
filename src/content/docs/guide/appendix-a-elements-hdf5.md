---
title: "Appendix A: Elements HDF5"
description: "This Dataset will be common to all the different kinds of recordings"
sidebar:
  order: 8
---

## Misc

This Dataset will be common to all the different kinds of recordings

### Version 1

Compatible with

- Events v1
- Gapfree v1
- Episodic v1

### Structure

- Misc
  - Date time
  - Version : 1
  - Acquisition modality (Gapfree, Episodic, events)
  - Device type
  - Device name
  - Device serial number
  - Clamping modality: (Current clamp, voltage clamp)
  - Acquisition sw

## Events

### Version 1

- ch0
  - Baseline
    - Current Uom
    - Current resolution
    - Current multiplier
    - Voltage Uom
    - Voltage resolution
    - Voltage multiplier
    - I: Dataset
      - Sampling rate (Hz)
      - Sampling period (s)
    - V: Dataset
      - Sampling rate (Hz)
      - Sampling period (s)
  - Events
    - Current Uom: the unit of measurement
    - Current Resolution: the resolution of each data
    - Current Multiplier: multiply by this number to go to the base unit of measurement (ie: 1e-9 for nA)
    - Voltage Uom
    - Voltage resolution
    - Voltage multiplier
    - Sampling rate (Hz)
    - Sampling period (s)
    - ev0: Readout Dataset
      - Sample offset: the position measured in samples from the beginning of the recording
      - Stimulus: the value of the stimulus (assumed constant) for the event
    - ev1
    - ..
    - evn
- ch1
- ..
- chn

## Gapfree

### Version 1

Electrophysiology Channels:

- ch0
  - Current Uom
  - Current resolution
  - Current multiplier
  - Voltage Uom
  - Voltage resolution
  - Voltage multiplier
  - I: Dataset
    - Sampling rate (Hz)
    - Sampling period (s)
  - V: Dataset
    - Sampling rate (Hz)
    - Sampling period (s)
- ch1
- ..
- chn

Other measurements

- channel_name_0: could be different things (Temperature, light intensity, buffer pressure...)
  - Measurement Uom
  - Meas resolution
  - Meas multiplier
  - Meas: Dataset
    - Sampling rate (Hz)
    - Sampling period (s)
- channel_name_1
- ..
- channel_name_n

## Episodic

### Version 1

- ch0
  - Sweeps
    - Current Uom: the unit of measurement
    - Current Resolution: the resolution of each data
    - Current Multiplier: multiply by this number to go to the base unit of measurement (ie: 1e-9 for nA)
    - Voltage Uom
    - Voltage resolution
    - Voltage multiplier
    - Sampling rate (Hz)
    - Sampling period (s)
    - sw0: Current-Voltage Dataset (multidimensional array with current in the first line and voltage in the second)
      - Sample offset: the position measured in samples from the beginning of the recording
    - sw1
    - ..
    - swn
- ch1
- ..
- chn
