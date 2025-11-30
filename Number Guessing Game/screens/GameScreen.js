import {
  View,
  Text,
  Alert,
  FlatList,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import Title from "../components/Title";
import NumberContainer from "../components/NumberContainer";
import { useEffect, useState } from "react";
import PrimaryButton from "../components/PrimaryButton";
import Card from "../components/Card";
import { Ionicons } from "@expo/vector-icons";
import InstructionText from "../components/InstructionText";
import GuessLogItems from "../components/GuessLogItems";
function randomBetween(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min;
  if (rndNum === exclude) {
    return randomBetween(min, max, exclude);
  }
  return rndNum;
}
let minBoundary = 1;
let maxBoundary = 100;
const GameScreen = ({ userNumber, handleGameOver, handleGuessRounds }) => {
  const intialGuess = randomBetween(1, 100, userNumber);
  const [currentGuess, setCurrentGuess] = useState(intialGuess);
  const [guessRounds, setGuessRounds] = useState([intialGuess]);
  const { width, height } = useWindowDimensions();
  useEffect(() => {
    if (currentGuess === userNumber) {
      handleGameOver();
      handleGuessRounds(guessRounds.length);
    }
  }, [currentGuess, userNumber, handleGameOver]);
  useEffect(() => {
    minBoundary = 1;
    maxBoundary = 100;
  }, []);
  function nextGuessHandler(direction) {
    // direction => 'lower', 'greater'
    if (
      (direction === "lower" && currentGuess < userNumber) ||
      (direction === "greater" && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", "You know that this is wrong...", [
        { text: "Sorry!", style: "cancel" },
      ]);
      return;
    }

    // ...rest of the logic
    if (direction === "lower") {
      maxBoundary = currentGuess;
    } else {
      minBoundary = currentGuess + 1;
    }
    const newRndNumber = randomBetween(minBoundary, maxBoundary, currentGuess);
    setCurrentGuess(newRndNumber);
    setGuessRounds((prevGuessRounds) => [newRndNumber, ...prevGuessRounds]);
  }
  let content = (
    <>
      <NumberContainer>{currentGuess}</NumberContainer>

      <Card>
        <InstructionText style={{ marginBottom: 16 }}>
          Higher or Lower?
        </InstructionText>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flex: 1, marginHorizontal: 4 }}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, "lower")}>
              <Ionicons name="remove" size={24} color="white" />
            </PrimaryButton>
          </View>

          <View style={{ flex: 1, marginHorizontal: 4 }}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, "greater")}>
              <Ionicons name="add" size={24} color="white" />
            </PrimaryButton>
          </View>
        </View>
      </Card>
    </>
  );
  if (width > 500) {
    content = (
      <>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={{ flex: 1 }}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, "lower")}>
              <Ionicons name="remove" size={24} color="white" />
            </PrimaryButton>
          </View>
          <NumberContainer>{currentGuess}</NumberContainer>
          <View style={{ flex: 1 }}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, "greater")}>
              <Ionicons name="add" size={24} color="white" />
            </PrimaryButton>
          </View>
        </View>
      </>
    );
  }
  return (
    <View style={{ flex: 1, padding: 16, alignItems: "center" }}>
      <Title>Opponent's Guess</Title>
      {content}
      {/* FlatList MUST have flex: 1 */}
      <View style={{ flex: 1, marginTop: 16 }}>
        <FlatList
          data={guessRounds}
          renderItem={(item) => (
            <GuessLogItems
              roundNumber={guessRounds.length - item.index}
              guess={item.item}
            />
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
};

export default GameScreen;
