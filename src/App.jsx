import { useState, useEffect } from "react";
import axios from "axios";
import ProfileCard from "./components/UserCard";

export default function App() {
  // const usersProfiles = [
  //   {
  //     avatarUrl:
  //       "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4855.jpg",
  //     name: "Ali BEN MOHAMED",
  //     email: "ali@exemple.com",
  //     class: "DSI-22",
  //   },
  //   {
  //     avatarUrl:
  //       "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4855.jpg",
  //     name: "Ali BEN MOHAMED",
  //     email: "ali@exemple.com",
  //     class: "DSI-22",
  //   },
  //   {
  //     avatarUrl:
  //       "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4855.jpg",
  //     name: "Ali BEN MOHAMED",
  //     email: "ali@exemple.com",
  //     class: "DSI-22",
  //   },
  // ];

  const [usersProfiles, setUsersProfiles] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/etudiants/")
      .then((response) => {
        console.log(response);
        setUsersProfiles(response.data.donnees);
      })
      .catch((err) => {
        setUsersProfiles([]);
        console.error(err);
      });
  }, []); // exécuté une seule fois

  return (
    <div>
      {usersProfiles.map((userProfile) => (
        <ProfileCard key={userProfile.id} profil={userProfile} />
      ))}
    </div>
  );
}
