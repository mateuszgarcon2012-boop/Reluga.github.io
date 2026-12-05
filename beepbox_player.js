var beepbox = (function (exports) {
    'use strict';

    /*!
    Copyright (C) 2026 Reluga

    Permission is hereby granted, free of charge, to any person obtaining a copy of
    this software and associated documentation files (the "Software"), to deal in
    the Software without restriction, including without limitation the rights to
    use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
    of the Software, and to permit persons to whom the Software is furnished to do
    so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
    */ 
    class Config {
    }
    Config.scales = toNameMap([
        { name: "Major", realName: "Perphaps one of the most used scales in existance.", flags: [true, false, true, false, true, true, false, true, false, true, false, true] },
        { name: "Minor", realName: "Perphaps one of the most used scales in existance.", flags: [true, false, true, true, false, true, false, true, true, false, true, false] },
        { name: "Pentatonic Major", realName: "Very frequently used. Not much else to say.", flags: [true, false, true, false, true, false, false, true, false, true, false, false] },
        { name: "Pentatonic Minor", realName: "Very frequently used. Not much else to say.", flags: [true, false, false, true, false, true, false, true, false, false, true, false] },
        { name: "Blues Major", realName: "The major version of the Blues scale.", flags: [true, false, true, true, true, false, false, true, false, true, false, false] },
        { name: "Blues Minor", realName: "The minor version of the Blues scale..", flags: [true, false, false, true, false, true, true, true, false, false, true, false] },
        { name: "Double Harmonic Major", realName: "Commonly used in Romani music.", flags: [true, true, false, false, true, true, false, true, true, false, false, true] },
        { name: "Double Harmonic Minor", realName: "Commonly used in Romani music.", flags: [true, false, true, true, false, false, true, true, true, false, false, true] },
        { name: "Ryukyu", realName: "Means 'beautiful' in Japanese, and that name is accurate.", flags: [true, false, false, false, true, true, false, true, false, false, false, true] },
        { name: "Pelog Selisir", realName: "dunno", flags: [true, true, false, true, false, false, false, true, true, false, false, false] },
        { name: "Lydian", realName: "dunno", flags: [true, false, true, false, true, false, true, true, false, true, false, true] },
        { name: "Locrian", realName: "dunno", flags: [true, true, false, true, false, true, true, false, true, false, true, false] },
        { name: "Phrygian", realName: "dunno", flags: [true, true, false, true, false, true, false, true, true, false, true, false] },
        { name: "Dorian", realName: "dunno", flags: [true, false, true, true, false, true, false, true, false, true, true, false] },
        { name: "Jacked Toad", realName: "The scale used in the iconic song, Jacked Toad.", flags: [true, false, true, true, false, true, true, true, true, false, true, true] },
        { name: "Dumb", realName: "Originally named, currently named, and will always be named 'dumb.'", flags: [true, false, false, false, false, true, true, true, true, false, false, true] },
        { name: "No Dabbing", realName: "A scale which originated from Modbox. Used often by Lognes.", flags:[true, true, false, true, true, true, true, true, true, false, true, false] },
        { name: "Test Scale", realName: "**t", flags: [true, true, false, false, false, true, true, false, false, true, true, false] },
        { name: "Egyptian", realName: "dunno", flags: [true, true, false, false, true, true, false, true, true, false, true, false] },
        { name: "Whole Tone", realName: "The 'whole tone' scale is built entirely of tritones, making for some  unpleasant sounds. Only use if you know what you're doing!", flags: [true, false, true, false, true, false, true, false, true, false, true, false] },
        { name: "Chromatic (Free)", realName: "Allows for any combination of notes. Be careful of dissonance!", flags: [true, true, true, true, true, true, true, true, true, true, true, true] },
        { name: "Custom Scale...", realName: ".", flags:[true, false, true, true, false, true, true, true, true, true, true, false] },
    ]);
    Config.keys = toNameMap([
        { name: "C", isWhiteKey: true, basePitch: 12 },
        { name: "C♯", isWhiteKey: false, basePitch: 13 },
        { name: "D", isWhiteKey: true, basePitch: 14 },
        { name: "D♯", isWhiteKey: false, basePitch: 15 },
        { name: "E", isWhiteKey: true, basePitch: 16 },
        { name: "F", isWhiteKey: true, basePitch: 17 },
        { name: "F♯", isWhiteKey: false, basePitch: 18 },
        { name: "G", isWhiteKey: true, basePitch: 19 },
        { name: "G♯", isWhiteKey: false, basePitch: 20 },
        { name: "A", isWhiteKey: true, basePitch: 21 },
        { name: "A♯", isWhiteKey: false, basePitch: 22 },
        { name: "B", isWhiteKey: true, basePitch: 23 },
        ]);
