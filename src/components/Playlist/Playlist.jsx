import "./Playlist.css";

import {
  useRef,
  useState,
  useEffect
} from "react";

import {
  FaPlay,
  FaPause,
  FaForward,
  FaBackward,
  FaRedo,
  FaDownload,
  FaThumbsUp
} from "react-icons/fa";

import mustang from "../../assets/music/Mustang.mp3";

import coverMustang from "../../assets/images/CIA-Mustang.jpg";

import MOB from "../../assets/music/Big Shaggy - Mob.mp3"
import coverMob from "../../assets/images/MOB.jpg"

const songs = [
  {
    title: "Mustang",
    artist: "CIA",
    file: mustang,
    cover: coverMustang
  },

  {
    title: "MOB",
    artist: "Big Shaggy",
    file: MOB,
    cover: coverMob
  }
];

function Playlist() {

  const [currentSong,setCurrentSong] =
    useState(0);

  const [isPlaying,setIsPlaying] =
    useState(false);

  const [progress,setProgress] =
    useState(0);

  const [currentTime,setCurrentTime] =
    useState(0);

  const [duration,setDuration] =
    useState(0);

  const [likes,setLikes] =
    useState({});

  const [likedSongs,setLikedSongs] =
    useState({});

  const audioRef = useRef();

  const song = songs[currentSong];

  useEffect(() => {

    const savedLikes =
      localStorage.getItem("songLikes");

    const savedLikedSongs =
      localStorage.getItem("likedSongs");

    if(savedLikes){
      setLikes(JSON.parse(savedLikes));
    }

    if(savedLikedSongs){
      setLikedSongs(
        JSON.parse(savedLikedSongs)
      );
    }

  }, []);


  useEffect(() => {

    audioRef.current.load();

    if(isPlaying){
      audioRef.current.play();
    }

  }, [currentSong]);

  const togglePlay = () => {

    if(isPlaying){

      audioRef.current.pause();

    }else{

      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {

    setCurrentSong(
      (prev)=>(prev + 1) % songs.length
    );
  };

  const prevSong = () => {

    setCurrentSong(
      (prev)=>
      prev === 0
      ? songs.length - 1
      : prev - 1
    );
  };

  const restartSong = () => {

    audioRef.current.currentTime = 0;

    audioRef.current.play();

    setIsPlaying(true);
  };

  const updateProgress = () => {

    const current =
      audioRef.current.currentTime;

    const total =
      audioRef.current.duration;

    setCurrentTime(current);

    setDuration(total);

    setProgress(
      (current / total) * 100
    );
  };

  const formatTime = (time) => {

    if(isNaN(time)) return "0:00";

    const minutes =
      Math.floor(time / 60);

    const seconds =
      Math.floor(time % 60);

    return `${minutes}:${
      seconds < 10
      ? "0" + seconds
      : seconds
    }`;
  };

  const handleLike = (songIndex) => {

    if(likedSongs[songIndex]) return;

    const updatedLikes = {
      ...likes,
      [songIndex]:
      (likes[songIndex] || 0) + 1
    };

    const updatedLikedSongs = {
      ...likedSongs,
      [songIndex]: true
    };

    setLikes(updatedLikes);

    setLikedSongs(updatedLikedSongs);

    localStorage.setItem(
      "songLikes",
      JSON.stringify(updatedLikes)
    );

    localStorage.setItem(
      "likedSongs",
      JSON.stringify(updatedLikedSongs)
    );
  };

  return (

    <>

    <section
      id="playlist"
      className="playlist"
    >
    <div className="section-title">

  <h1 className="bg-title">PLAYLIST</h1>

</div>

      <div
  className={`player-card ${
    isPlaying ? "player-active" : ""
  }`}
>
        <div
  className={`cover-wrapper ${
    isPlaying ? "playing" : ""
  }`}
>

  <img
    src={song.cover}
    alt={song.title}
    className="cover"
  />

  <div className="music-icon">
    🎵
  </div>

</div>

        <h3>
          {song.title}
        </h3>

        <p>
          {song.artist}
        </p>

        <div className="like-section">

          <button
            className={`like-btn ${
              likedSongs[currentSong]
              ? "liked"
              : ""
            }`}
            onClick={() =>
              handleLike(currentSong)
            }
          >

            <FaThumbsUp />

          </button>

          <span>
            {likes[currentSong] || 0}
          </span>

        </div>

        <audio
          ref={audioRef}
          onTimeUpdate={updateProgress}
        >

          <source
            src={song.file}
            type="audio/mp3"
          />

        </audio>

        <div className="time-box">

          <span>
            {formatTime(currentTime)}
          </span>

          <span>
            {formatTime(duration)}
          </span>

        </div>

        <div className="progress">

          <div
            className="progress-fill"
            style={{
              width:`${progress}%`
            }}
          />

        </div>

        <div className="controls">

          <button
            className="download-btn"
            onClick={() => {

              const link =
                document.createElement("a");

              link.href = song.file;

              link.download =
                `${song.title}.mp3`;

              link.click();
            }}
          >

            <FaDownload />

          </button>

          <button
            onClick={prevSong}
          >

            <FaBackward />

          </button>

          <button
            className="play-btn"
            onClick={togglePlay}
          >

            {
              isPlaying
              ? <FaPause />
              : <FaPlay />
            }

          </button>

          <button
            onClick={nextSong}
          >

            <FaForward />

          </button>

          <button
            onClick={restartSong}
          >

            <FaRedo />

          </button>

        </div>

      </div>

    </section>
    </>
  );
}

export default Playlist;