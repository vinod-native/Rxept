import { Dimensions } from "react-native";

export const validateEmail = userEmail => {
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  if (re.test(String(userEmail).toLowerCase())) {
    return true;
  } else {
    return false;
  }
};

export const getRandomItems = (array, count) => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const wp = percentage => {
  const screenHeight = Dimensions.get('window').width;
  return (percentage / 100) * screenHeight;
};

export const hp = percentage => {
  const screenHeight = Dimensions.get('window').height;

  return (percentage / 100) * screenHeight;
};
