const { createApp } = Vue;

createApp({
    data() {
        return {
            currentIndex: null,
            songs: [
                // TEMPLATE - Replace with your actual student data
                // Copy this object structure for each of your 25 students
                {
                    studentName: "Jasmine Cabrera",
                    songTitle: 'Running Late (Until I’m Not)',
                    description: "I usually walk to the café on autopilot, so turning it into music made me notice how my pace changed along the way. I recorded the walk on Strava to get the GPS data, then converted the GPX file into a CSV and ran it through the CSV-to-MIDI mapper to generate notes. In the orange section, acoustic guitar layers come in to show me shifting from rushing to a slower walk. This is the point where I got my friend’s text and stopped hurrying. I chose acoustic guitar because it sounds warmer and less sharp than the electric guitar, so the change in pace is easy to hear. In the final light-green section, I added a flute so it feels softer and calmer as I get close to the café. A flute felt like the most relaxed sound available, and it leaves more space between notes, which matches how I was finally taking my time.",
                    platform: "Strava & Online Sequencer",// Options: "mp3", "suno", "elevenlabs", "onlinesequencer"
                    source: "https://onlinesequencer.net/5885509" // For mp3: "song1.mp3" | For suno/elevenlabs: full URL | For onlinesequencer: sequence ID or full URL
                },
                // team 2
                {
                    studentName: "Andrea Sobiesiak",
                    songTitle: "A Walk Around Campus ",
                    description: 'I decided to take a walk around campus because I am currently in my fourth year and I wanted to reminisce about my time at Waterloo and the amazing memories I have made here. This was a sentimental experience, and I wanted the audio to reflect the slow, reflective feeling of my walk. I used the Strava app to record my walk, exported the GPX file containing my movement data, and converted it into a CSV file. For my CSV-to-MIDI conversion, I used different aspects of my GPS data to determine the musical characteristics of the composition. The X coordinate controlled note pitch, while the Y coordinate controlled velocity. This meant that changes in my geographical movement influenced the melody and intensity of the music. ',
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=8ca5966a-47a6-4fc6-bcc0-dbeedfd78fd0"
                },


                // team 3
                {
                    studentName: "Nick Wang",
                    songTitle: "The Rhythm of Movement",
                    description: 'The Rhythm of Movement, explores the relationship between human movement, technology, and creative expression through electronic music. For this project, I experimented with a publicly available GPX recording of a walking route around Trinity Bellwoods in Toronto.The file contained GPS coordinates, timestamps, and elevation information.I converted the GPX data into a CSV file and extracted a continuous one- minute segment.Using the position and time data, I calculated movement speed and mapped the changing values into MIDI notes.Higher walking speeds produced higher pitches, while slower movements produced lower pitches.I also adjusted note velocity according to the speed values.This allowed the recorded movement to influence the musical melody rather than relying entirely on manually selected notes. After generating the MIDI sequence, I developed the composition into a more complete electronic music piece using Online Sequencer. ',
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5891536"
                },

                // team 4
                {
                    studentName: "Lynette Shen",
                    songTitle: "What the GPS Can't Hear",
                    description: `Predictable, rhythmic patterns can serve as a stabilizing anchor for people with ADHD, anxiety, or sensory dysregulation. My project's concept of discovering music through one's body made me instantly connect it with my daily life, where only two things can make me focus:  exercise and listening to repetitive rhythms. Initially, I wanted to xplore what a fitness tracker says my body did on a walk. Initially, I wanted to see how GPS and heart-rate data could be converted into beats, and whether I could make the sounds pleasant. Through the exploration, a gap appeared: the algorithm (GPS)seemed to identify my movement as a gailure, resulting in silence in the beat.`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5891777"
                },
                // team 5
                {
                    studentName: "Kiki Tan",
                    songTitle: "Huntress Mask",
                    description: `I initially experimented with hand gestures, but subtle differences were difficult to classify reliably under my recording conditions. A Huntress mask I had purchased for Halloween suggested another approach: using visually distinct objects. I selected trigger notes from the accompaniment’s main pitch material for greater cohesion. Through experimentation and AI-assisted arrangement suggestions, I developed my own simplified composition rather than reproducing the reference recording. The accompaniment establishes a tense atmosphere, while my actions introduce changes in pitch duration, and silence. I allow a complete eight-step cycle between changes so that handling objects remains manageable. This structure also leaves room for missed or delayed actions without requiring me to rush.`,
                    platform: "VCV Rack and Teachable Machine",
                    source: "Tan_Kiki_Project2_Performance_3.mp4"
                },
                // team 6
                {
                    studentName: "Tracey Chen",
                    songTitle: "Markham & Waterloo Walks",
                    description: `This project is a 3-minute musical piece built from two walks I recorded with Strava. One is a 52-minute evening walk near home in Markham in May 2022, and the other one is a 14-minute walk near the University of Waterloo campus in November 2026. I exported both walks from Strava as GPX files and converted them to CSV. The original files were too dense to use directly. I decided to keep one data point every 10 seconds and used an AI tool to help with the resampling, without changing any values. This gave me 284 points for 2022 and 86 for 2026. Since both routes are loops, the volume of each section gradually increases as I move further away and gradually decreases as I return. The project plays the 2022 walk first, then the 2026 walk, and finally lets the two plays together. I used Electric Piano for 2022 to give it a warm, nostalgic feel, and Synth Pluck for 2026 to make it clearer and more present. When the walks overlap, the 2022 part slowly fades so the present takes the lead. A soft background layer and bass tie everything together.`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5892927"
                },

                // team 7
                {
                    studentName: "Jowan Manjooran",
                    songTitle: "After Hours",
                    description: `I have been running regularly for the past few months and using Strava to track my runs. I started by exporting one of my runs from Strava as a GPX file. I then converted the data into CSV and MIDI formats so I could use it in Online Sequencer. I used elevation data to control the
pitch and the order of GPS points to determine when notes played. I chose a D minor scale and experimented with the settings to see how the data would sound as music. My first attempt sounded repetitive, and some of the notes were way too long. It did not really sound like a song, and I was not sure what direction to take. I tried different settings, adjusted the notes, and experimented with instruments until I found something I liked. I eventually used a
Rhodes keyboard sound for the melody and added a beat using the Drum Kit in Online Sequencer. That was when the composition began to feel more complete. I named the piece After Hours. While experimenting, I was reminded of the music from older
video games, especially Contra.`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5895770"
                },

                // team 8
                {
                    studentName: "Elizabeth Ciceu",
                    songTitle: "Night Run",
                    description: `The first time I heard Night Run, my reaction was, “Do I really run that slow?” I knew I was listening to a piece made from GPS data, but I still took the sound personally. It felt like the music was telling me something about how I had moved. That reaction gave me a reason to keep working on it. I exported the run as a GPX file, and its 3,310 GPS points were converted into a CSV. The points included coordinates, timestamps, and elevation. The coordinates and timestamps made it possible to estimate speed over different parts of the run. For the final version, the recording was divided into 64 equal stretches of time, with each stretch becoming one bar. The elevation halfway through each stretch determined the main piano note. Higher points on the route generally became higher notes. Speed affected how strongly the piano and bass notes were played, and some faster sections got an extra bass accent. The piece had a separate tempo of 112 beats per minute and lasted about two minutes and seventeen seconds.`, 
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5896509"
                },

                // team 9
                {
                    studentName: "Conan Duong",
                    songTitle: "Hill Print Workout ",
                    description: `Running is the part of my life that already has a beat. I wanted a track built from my own workout that I would actually play while running. Some songs I tried to pull inspiration from were Subtronics' Scream Saver,"Crankdat's "Bass Cannon" and RFTN's "Sleepwalk”, because I caught myself listening to those while running. The data is from my hill print workout i did on strava. three rounds of around 80 m hill sprint , a walk back down, and a 400 m track lap. My laps slowed from 102 to 118 to 125 seconds. I designed one mapping per section i chopped up the CSV file to 3 separate ones and tweaked each differently. I set the tempo to 150 BPM with half-time drums and planned the arrangement. I have little background in music theory so this part was fun for me. After putting it in to the online sequencer I created lines and turned them in to other midi files. Some examples are: using my laps for the intro, sprints for the drops, walks for the breakdown. The drums, bass, pads and risers as explained before were created in online sequencer themself and exported as MIDI files then all put together. I chose the instruments and adjusted in Online Sequencer for the final composition.`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5900791"
                },

                // team 10
                {
                    studentName: "Annora Zhu",
                    songTitle: "Night Walk, Montreal",
                    description: `I came to Montreal for a music festival. Walking downtown at night, I felt two cities at once: a quiet, old 
city of churches and museums, and a loud city of EDM concerts and bars. Night Walk, Montreal starts from one 17-minute, 1.2 km Strava walk: a CSV of 912 points with time, position, Elevation, speed and direction. My phone logged almost nothing at three red lights (gaps of 26,
15 and 18 seconds). I walked 379 m away and came back to within 24 m. In 42 readings my speed jumps  above 9 km/h, which I treat as GPS error. My heartbeat is missing: I felt it rise uphill, but GPS cannot record it..`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5891841"
                },

                // team 11
                {
                    studentName: "Zain Jafrani",
                    songTitle: "Treadmill Walk",
                    description: `For this project, I used biodata from an incline treadmill walk that I did earlier in the week, converting the data from Strava into MIDI. For my CSV to MIDI, I decided to structure the composition using the timestamp as the duration heart rate as the bpm. These created the base for a structure of the type of composition that I wanted to create. From there, I changed the default instrument for the raw MIDI file into hip-hop style drums while adding some additional notes to the original audio. Adding an additional drum kit from the BandLab assets helped me to enhance the composition further and add more depth to the track, giving it more layers rather than it just being a random sequence of different drum beats. Using these individual layers of the composition combined to create a cohesive track. After receiving feedback, I added additional melodic elements using piano chords throughout the track.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=41e0e66b-8745-4d5d-92c5-00315bf3e39b"
                },

                // team 12
                {
                    studentName: "Chloe Ma",
                    songTitle: "Witch house",
                    description: `Rather than treating the run as a record of distance or performance, I wanted to explore how its changing route could become a dark, energetic electronic piece. I was really interested in Witch house and how it offered a direction through its contrast between heavy bass, sharp synths, and haunting melodic sounds. I used a CSV containing 576 GPS points extracted from the run’s GPX recording. In the CSV-to-MIDI mapping, longitude controlled pitch, timestamps controlled note onset, and latitude controlled duration. I selected C pentatonic and 100x amplification, leaving octave unmapped. I initially experimented with mapping velocity too, but some notes became much louder than others, so I set velocity to ‘None’ for a more consistent volume. These decisions made the geographical data audible while limiting the pitch material enough to develop recurring musical ideas. The data supplied material, but I made sequencing decisions instead of presenting every point unchanged. I researched the instruments commonly used in witch house and listened to songs to understand how their layers worked together. This informed my choice of Reese and saw bass, pulsing synths, kicks, claps, hi-hats, and Dream Bells to create a balance between heavy rhythms and haunting melodies. I experimented with reverb, distortion, bitcrushing, chorus, and delay to shape the track’s rough, atmospheric sound, while adjusting gain and EQ to balance the layers.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=07e9a493-e9a7-4045-a8df-1d1ff2fd3702"
                },

                // team 13
                {
                    studentName: "Frank Le",
                    songTitle: "Three Of My Runs",
                    description: `This composition is built from three of my runs recorded on Strava. Each run was exported as a CSV logging a timestamp roughly every second, with GPS position, distance, speed, GPS accuracy and altitude. I converted each file to MIDI with a CSV-to-MIDI mapper, using the same mapping for all three. Latitude (position_lat) controls pitch, so each melody follows how far north or south I travelled. Timestamp controls when notes sound, preserving the real pacing of the run. Speed controls velocity, so faster stretches play louder, and GPS accuracy controls duration. I left octave unmapped to keep each line in a stable register, and set the scale to D minor so all three runs share one harmonic world. I uploaded the files unedited, which kept the data honest but made the raw MIDI dense and uneven. In Logic, I arranged the three MIDI files in 4/4 at 120 BPM across bass, electronic synths, percussion, bells and keyboard instruments. Alchemy shapes the bass and organ, including a recorded transition between sections. ChromaVerb gives the bass depth, Expander shapes the dynamics of the percussion, and the Arpeggiator turns the bell notes into rhythmic patterns.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=0f4abbda-56b3-4c76-9d19-9422d526079a"
                },

                // team 14
                {
                    studentName: "Peter Kravets",
                    songTitle: "I Walk Up To The Rig",
                    description: `I wanted a beat-driven track, so I designed a piece where the machine builds the groove and my body, read through an AI, plays the melody on top. I trained a Teachable Machine image model with six classes: Right Arm, Left Arm, Both Arms, X, To The Side and Resting, with about 165 webcam samples each. In the Web MIDI Bridge, each gesture triggers one note of C major pentatonic (C5 to A5) and Resting is silent. loopMIDI carries the notes into VCV Rack, where they play a triangle-wave lead. Underneath, two SEQ 3 sequencers at 100 BPM run a kick, hi-hats, bass, pad and arpeggio, each routed through a Mutes module ordered in the sequence I bring them in. The video tells that story: I walk up to the rig, switch layers on one by one, then perform over the full track.`,
                    platform: "VCV Rack and Teachable Machine",
                    source: "412 Project 2.mp4"
                },

                // team 15
                {
                    studentName: "Emerson Sanchez",
                    songTitle: "Video Game-esque",
                    description: `One of my favourite types of music is the atmospheric video game-esque genre, my goal for this composition was to re-create that same feeling. While this type of music does not typically use the norms found in more traditional music such as a hook, chorus or climax, it serves more as a purpose of a calming element, allowing more space in the environment. 
In my Strava Data, I kept it simple and used the basic data sample of the CSV file and did not change any parameters. This resulted in a 25-minute file that ranged from repeating notes to a few high-to-low notes. The start of the composition was loud and was usable; however, a bit later in the timeline, it started to sound more familiar in a sense of repeating tones as well as a basic gradual pitch in the notes. In the 25-minute composition, I split my MIDI data into parts where the composition often repeated a few notes, and others that had a combination of high to low notes. I lengthened each note to create a sense of environment and added to some of the high notes of the composition, while also accounting for octaves specifically in the piano sections, where it would evoke that sense of wide-open scale. To deepen that atmospheric feel, I wrote custom parts using BandLab’s keyboard tool, shifting octaves and layering smart chords across synth, choir, and violin voices to create a rich, textured background. All together, the composition simulates that open and adventurous atmosphere that most video games would contain, while also translating my personal Strava data into sound, using my body as an instrument to reflect the value of taking in the world around yourself.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=0fbd316b-67e5-476b-aa24-7e81f112d352"
                },

                // team 16
                {
                    studentName: "Emily He",
                    songTitle: "Outdoor Walking Path",
                    description: `Turning my personal 
walking route into a layered Pop and R&B music track. A lot of time, people see GPS data 
just as numbers on a screen or just a way to check directions. However, my goal with this 
piece was to explore how the physical movement of our bodies through everyday spaces like taking a walk in the neighborhood or park can be translated into a warm, comforting musical experience. Inspired by a sweet, relaxed vibe of modern R&B songs called “Love Love Love” covered by Liu Yaowen. Wishing to bridge the gap between raw geographic data and human emotion.
First of all, to build the foundation of the track, I recorded my outdoor walking path through 
Strava, turned it into excel data and extracted three main data streams: Longitude, latitude, and elevation. Through the MIDI mapping, my horizontal movement and longitude became the main melody, which I played using a studio grand piano to capture the turns and pacing of my walk. For the low Electric Bass, I used my elevation data, so the song has a steady bottom sound. Lastly, my latitude data was used to decide the breaks and the volume.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=4a3bba99-2fbd-4b5e-a58c-48f77b4512f7"
                },

                // team 17
                {
                    studentName: "Charlie Cilla",
                    songTitle: "My Trip To Space",
                    description: `I had already been using TouchDesigner and VCV Rack to turn
the pixels of a video into sound. I wanted to create a soundtrack for my trip to space, and Stream B let me use the footage from that trip twice: as the training data for my machine learning model, and as the visuals that shape the sound while it plays. I began by creating a script with AI that collected the frames showing individual and group faces from my Casio clips. The first version kept mistaking landscapes for faces, so I switched to Google's MediaPipe face detector and sorted everything again. I trained Teachable Machine on six classes: no face, face left, centre, right, close-up, and group, keeping only the 75 strongest and most distinct images in each. I then linked TouchDesigner and OBS to the MIDI bridge to create an ensemble of all the elements. TouchDesigner sends the colour, brightness and motion of the clips to Rack, while OBS passes the same picture to Teachable Machine, whose predictions the bridge turns into MIDI. Four classes are gates on their own notes, while no face and group are continuous CC values so they fade instead of switching. In Rack, an empty frame brings in a breathing synth line and twinkling notes, a face on the left brings a low pad, the centre plays lead blips, the right adds glitchy ticks inspired by Radiohead's "Spinning  Plates", a close-up rings a bell, and a group swells into strings, all over a Boards of Canada-inspired bed in D minor.`,
                    platform: "VCV Rack and Teachable Machine",
                    source: "Project 2 Part 1.mp4"
                },

                // team 18
                {
                    studentName: "Dolapo Ajiboye",
                    songTitle: "Personal Music Tastes",
                    description: `To create the initial melody, I recorded my walk using Strava and downloaded the activity data as both a GPX and FIT file, then converted both to a CSV file and then to a MIDI file. For the final composition, I used variation 1 from Lab 2, where I used longitude to determine the notes, elevation to control velocity, timestamps to determine when notes were played, and latitude to determine their duration. I used this variation since I felt as though it gave me the most upbeat melody, and it was also the one with the most variations that I felt I would work with. After that, I treated it as a starting point for further experimentation. I adjusted the tempo to 130 BPM to make it punchier and more energetic. Initially, I wanted to make sure I used all of the original melody as a whole, but then later changed my mind and began to slice it into sections, selecting faster-paced sequences I liked and beginning to rearrange them. I started out with just a grand piano and then started adding instruments like several drum machines that had different beats and then layered them, later adding an acid synth bass. My musical direction was influenced by the types of music I enjoy listening to, as well as 'Monoco' one of the soundtracks from Clair Obscur: Expedition 33, a turn-based video game with really upbeat and energetic music that I like. I experimented with including some of its music in my composition, since I really enjoy the vibe of it. I then recreated the melody from the song, including and experimanting with other instruments, the flute, saxophone, bass guitar, French horn, and percussion.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/track/c75e95a5-250e-4b93-8b09-b7fb7e59662d?sharedKey=jDmCcYCJrECNvRvZlWLPTA"
                },

                // team 19
                {
                    studentName: "Fiona Luo",
                    songTitle: "Back to Where I Started",
                    description: `My composition Back to Where I Started, is inspired by the idea that life is often like a circular journey. Although we may return to the same place physically, the experiences and emotions we go through long the way can change how we feel when we return. Through this project, I wanted to express this inner journey of personal growth and emotional change, rather than simply the physical journey from one place to another.To begin with, I collected 447 GPS data points over approximately 7 minutes and 27 seconds. Then I converted the data Into a CSV file and created three MIDI variations based on elevation, longitude, and latitude. I explored how changes in elevation, longitude, and latitude could represent emotional ups and downs, movement, and changes in direction through music. However, the original melodies sounded random and repetitive. Instead of using every generated note, I selected useful parts and adjusted their pitch, length, and rhythm to create more connected melodies. Building on these melodies, the final composition combines orchestral instruments with electronic sounds. It first begins with a simple piano melody that represents a familiar starting point. As the music develops, more instruments are introduced to create a sense of exploration. Then, the cello creates a quieter and more thoughtful atmosphere before the violin and acoustic guitar bring the music to its emotional peak. After the climax, the music box then creates a feeling of nostalgia, followed by the return of the opening piano theme.`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5902775"
                },

                // team 20
                {
                    studentName: "Sydney Phothitay",
                    songTitle: "A Dog's Journey",
                    description: `I gathered my biodata by taking a walk with my dog in the afternoon, as per usual except have in recorded. The next time, I had taken us along a different route and did a bit of a jog. By the final recording I had used, I allowed my dog to be the one to lead the journey. I let him pull me this way and that and stopped whenever he wanted to check something out which I found had influenced the midi output as you can find plateaus from when we would slow or stop completely and points where it seems to pick up and vary quite a bit due to our pacing/velocity changes. Interestingly, he led me down a path we’ve never taken before on our walks before returning to the more familiar route we typically follow.In terms of composition, I experimented quite a bit as someone with extremely limited knowledge and experience in working with sound and music. I tried to find inspiration through video games to help influence my work. Namely, I listened to how artist Toby Fox structured some of his tracks as his game was an adventure type with cute motifs and a some much more mellowed out tracks. I found parts of the natural melody created and took some key scales that went up and down to repeat throughout. Minor changes and additions were made to a couple of the scales to reduce some awkwardness but generally I tried to embrace the strange rhythms including one scale that was mostly descending and strangely sounded a bit menacing.The bassline utilizes the same Strava walk but mapped differently by the csv to midi compiler and is almost untouched. I cut it down where the scales were a bit too chaotic for a bass and it streams through the whole piece. When cycling through various instruments, many didn’t feel right and were “pluckier” than I had liked but this gave me a lot of insight as to how certain “sounds” or “vibes” are made in music. The drastic difference between the various adjustments of seemingly the same instrument or same type of instrument completely gives a piece a different feel. I opted for instruments that kept a digitized, synth vibe, and contrasted some of it with more classical instruments that are inspired by video games. It's still somewhat chaotic but I attempted to mellow it out a bit since the journey my dog is on is not fully fast paced. I like to think that the melody and its steps are representative of his quick moving paws crossing the pavement, slowing down, and then also focusing in on his little snout, all busy and at work!`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=e350b41d-7950-439f-9b6a-2bf591eafdb4"
                },

                // team 21
                {
                    studentName: "Fodé Doumbouya",
                    songTitle: "Bodybuilding Poses ",
                    description: `I chose the theme of bodybuilding because it neatly fits into what I wanted to showcase: the idea of human beings being judged by machines. Bodybuilding is already a system of classification with competitors having to hold mandatory poses while judges decide whether their body meets the ideal. That is the idea I wanted to flip, machines judging me to determine whether my body was the ideal. I trained the teachable machine image model on thirteen classes: Six bodybuilding poses performed correctly, and the same six performed incorrectly, and an Idle class. Each Class I held around 120 to 250 webcam samples. Through the MIDIbridge, each class sends a gated MIDI note once the model’s confidence passes the threshold, depending on the pose, some thresholds were tuned higher than others. The main idea I wanted to go for was that each “wrong” version of a pose was a semitone above its correct counterpart. Correct poses build a D minor chord (D3, A3, C4, E4, G4, and D5 being the finale, Most Muscular pose) while the wrong form of these poses should audibly sound oT or out of tune. Idle plays a static noise. In VCV Rack, MIDI to CV runs polyphonically into a sawtooth VCO, shaped by an ADSR with a long release and passed through a VCA. Because each note rings out after a pose ends, a wrong pose acts as a counter to the correct note while it quiets.The performance is meant to represent a three-round posing routine: a clean first round where the chord builds, a fatigue round where my form slips and the harmony sours, and a poor final round where I switch between right and wrong to throw oT the melody. It ends with the Most Muscular pose, held as long as I can as a final act of perseverance.`,
                    platform: "VCV Rack and Teachable Machine",
                    source: "GBDA 412 - ScreenRecording.mp4"
                },

                // team 22
                {
                    studentName: "Fadeel Kosoko",
                    songTitle: "MONKEYING AROUND",
                    description: `My project, Monkeying Around, explores the relationship between physical movement, personal data, and music. Using Strava activity data as my starting point, I wanted to transform information that would normally appear as numbers, routes, and performance measurements into something people could experience through sound. I was interested in what would happen if everyday physical activity could become a musical composition. Rather than simply looking at data as something to measure or analyze, I wanted to give it a creative and emotional identity.The original Strava-generated MIDI file acts as the foundation of my composition. I wanted to preserve this material because it represents the connection between the music and the physical activity that inspired it. The notes were not originally written by me but generated through a system that translates movement into musical information. This creates an interesting relationship between technology and creativity. The data provides the starting structure, while I make artistic decisions about how that structure develops and sounds. I am developing the composition in BandLab, taking an experimental approach influenced by jazz and 1990s R&B. I chose these influences because I enjoy their warmth, rhythm, atmosphere, and expressive qualities. I wanted the composition to feel soulful and somewhat nostalgic while still having unexpected moments. The title, Monkeying Around, reflects the playful nature of my creative process. I am experimenting with sounds, layering instruments, and allowing myself to explore ideas without being restricted by traditional musical expectations. My production process began with the original Strava piano recording. Although I liked the connection between the data and the piano, I initially found that the sound felt somewhat flat on its own. To develop it further, I duplicated the original piano track and experimented with changing the second version into a synthesizer. I also introduced a jazz drum pattern to establish a rhythmic foundation. My next steps involve incorporating additional elements such as ambient pads, bass, mallet-like sounds, and different audio effects to create a fuller listening experience.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/revisions/518b373a-15e6-4e7e-b99f-5946bf954cd2?sharedKey=VxHerydT-keXtpUhw7Pj6A"
                },

                // team 23
                {
                    studentName: "Yolanda Wang",
                    songTitle: "Daydream Echo",
                    description: `For my composition, Daydream Echo, I collected movement data through Strava during a ten-minute walk. I then converted the recorded data into a CSV file and converted it into MIDI files for further editing in BandLab. During my walk, I found myself observing people and activities on the street while sometimes drifting into my imagination. I wanted to express this experience through music by establishing a dreamy and experimental vibe. Although the data itself does not directly capture my emotions or imagination, my decisions allow me to express the experience behind the recorded movement. This relationship between physical movement, imagination, and digital sound inspired my final composition, Daydream Echo. During the data conversion process, I tried different mapping settings to explore variations in pitch, duration, and time. For the final composition, I selected three different MIDI outputs generated from the same CSV file. For the introduction, I used a relatively fast and irregular sequence with an electronic synth to attract listeners and establish an experimental atmosphere. I then sliced a section from the second MIDI file and used a softer synth pad to create a transition, representing the movement from reality into a daydream. The third MIDI file became the main motif of the composition. I selected a short ascending rhythmic sequence and repeated it throughout the piece. Its repetitive nature represents both the continuous rhythm of walking and the continuing thoughts during a daydream. To avoid excessive repetition, I introduced variations through changes in octave, note length, and short embellishments. I also removed certain elements at some points to create breathing space before gradually bringing them back.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=0ba91239-8183-4d96-9d50-83b483dc201e"
                },

                // team 24
                {
                    studentName: "Min Htet Naing",
                    songTitle: "Jogging Time With Friends",
                    description: `This is a two-minute-thirty-second jazz and soul-pop composition inspired by my evening jogging time with friends around Waterloo. My source material was a CSV containing GPS longitude, latitude, elevation, and timestamps, without heart-rate measurements. I approached this information as material for composition. The aim was to make variations audible within a musical structure, giving the route an expressive character through pitch, rhythm, and instrumental texture. The CSV was converted into a MIDI arrangement. My creative direction was to move from upbeat pop toward a slower jazz and soul sound. The arrangement uses electric guitar, electric piano, bass, brass, and drums at 96 BPM. I chose KUN’s “Deadman” as a reference for the mood I wanted, without asking to reproduce its melody. The Am9, Dm9, Fmaj9, and E7♯9 progression gives the piece a bluesy harmonic foundation. Repeated guitar notes create moments of intensity, while off-beat brass accents and a swung drum pattern provide movement. Fuller passages contrast with quieter sections, giving the melody space and preventing every instrument from competing throughout the piece.`,
                    platform: "Strava & Online Sequencer",
                    source: "https://onlinesequencer.net/5905451"
                },

                // team 25
                {
                    studentName: "Jarnail Singh Bhinder",
                    songTitle: "When You Fight A Boss",
                    description: ` I honestly was interested in exploring how my physical activity could be used to create music. Since I don't have a lot of experience with composing music, I thought this would be an interesting way to get started. My goal was to create something similar to Elden Ring's music. I wanted the composition to be dramatic and make you feel like you're in a tense situation, similar to when you fight a boss in a video game. For my Strava data, I followed the CSV-to-MIDI mapping process that we learned during our labs. This let me easily convert my activity data into MIDI notes that would be used as the starting point in my composition. Originally, when I added the notes to the sequencer, they started off as Grand Piano notes, but I changed them to Solo Violin because I thought it better fit the composition I was trying to create. I also rearranged notes and played around with the lengths to make them work better with each other. For the editing process, I used BandLab to build and complete my composition around the MIDI data. I added in a French horn, a cello, and vocals to create more of an orchestra. I had the violin carry the piece, while the French horn and cello added a strong, deeper tone. I experimented with many different note placements, instruments and lengths. Some parts of the composition have shorter notes to add more to it rather than having it all in longer notes. I also feel that changing the lengths of the notes makes the music feel more dramatic in certain areas. I also reused certain patterns but changed them so the composition wouldn't feel repetitive.`,
                    platform: "BandLab & Strava",
                    source: "https://www.bandlab.com/embed/?id=ba34e54c-29a8-4016-b267-cc7f26f0d5da"
                },

                // team 26
                // {
                //     studentName: "",
                //     songTitle: "",
                //     description: "",
                //     platform: "",
                //     source: ""
                // }


            ]
        };
    },
    computed: {
        currentSong() {
            return this.currentIndex !== null ? this.songs[this.currentIndex] : null;
        }
    },
    methods: {
        selectSong(index) {
            this.currentIndex = index;
        },
        nextSong() {
            if (this.currentIndex !== null && this.currentIndex < this.songs.length - 1) {
                this.currentIndex++;
            }
        },
        previousSong() {
            if (this.currentIndex !== null && this.currentIndex > 0) {
                this.currentIndex--;
            }
        },

        getEmbedUrl(source, platform) {
            // Handle different platform embed URL formats

            if (platform === 'BandLab & Strava') {

                return source; // Return as-is if already formatted
            }

            if (platform === 'suno') {
                // Suno embed format: extract song ID from URL
                // Example: https://suno.com/song/abc123 -> embed URL
                if (source.includes('suno.com/song/')) {
                    const songId = source.split('suno.com/song/')[1].split('?')[0];
                    return `https://audiopipe.suno.ai/?item_id=${songId}`;
                }
                return source; // Return as-is if already formatted
            }

            if (platform === 'elevenlabs') {
                // ElevenLabs usually provides direct embed URLs
                // If it's a share link, it typically works directly in iframe
                return source;
            }


            if (platform === 'Strava & Online Sequencer') {
                // OnlineSequencer format
                // If source is just the ID: "2832847"
                // If source is full URL: "https://onlinesequencer.net/2832847"
                if (source.includes('onlinesequencer.net')) {
                    const seqId = source.split('onlinesequencer.net/')[1].split('?')[0];
                    return `https://onlinesequencer.net/${seqId}`;
                } else {
                    // Assume it's just the ID
                    return `https://onlinesequencer.net/${source}`;
                }
            }



            return source;
        }
    },
    mounted() {
        // Optional: Auto-select first song on load
        if (this.songs.length > 0) {
            this.currentIndex = 0;
        }
    }
}).mount('#app');