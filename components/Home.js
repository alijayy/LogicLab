import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native"

const HomeScreen = () => {
  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header Section */}
      <View className="pt-12 pb-8 px-6">
        <Text className="text-5xl font-bold text-black text-center">LogicLab Vision</Text>
        <Text className="text-lg text-gray-700 text-center mt-3">
          Learn Digital Logic Gates with{"\n"}Camera Recognition
        </Text>
      </View>

      <View className="px-6 py-8">
      </View>

      {/* Buttons Section */}
      <View className="px-6 pb-12 gap-4">
        {/* Start Camera Scan Button */}
        <TouchableOpacity
          className="py-4 px-6 border border-gray-300 rounded-full bg-white active:bg-gray-50"
          onPress={() => console.log("Start Camera Scan")}
        >
          <Text className="text-center text-lg font-semibold text-black">Start Camera Scan</Text>
        </TouchableOpacity>

        {/* Manual Inputs Button */}
        <TouchableOpacity
          className="py-4 px-6 border border-gray-300 rounded-full bg-white active:bg-gray-50"
          onPress={() => console.log("Manual Inputs")}
        >
          <Text className="text-center text-lg font-semibold text-black">Manual Inputs</Text>
        </TouchableOpacity>

        {/* Learn Button */}
        <TouchableOpacity
          className="py-4 px-6 border border-gray-300 rounded-full bg-white active:bg-gray-50"
          onPress={() => console.log("Learn")}
        >
          <Text className="text-center text-lg font-semibold text-black">Learn</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default HomeScreen