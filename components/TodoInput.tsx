import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, TextInput, TouchableOpacity, View } from 'react-native';

const TodoInput = () => {

  const {colors, toggleDarkMode} = useTheme();
  const homeStyles = createHomeStyles(colors);
  const [newtodo, setNewtodo] = useState("");
  const addTodo = useMutation(api.todos.addTodos);

  const handleAddTodo = async () => {
    if(newtodo.trim())
    {
      try {
        await addTodo({text: newtodo.trim()})
        setNewtodo("")
      } catch (error) {
        Alert.alert("Error! Failed to add Todo")
      }
    }
  }

  return (
    <View style={homeStyles.inputSection}>
    <View style={homeStyles.inputWrapper}>
      <TextInput 
      style={homeStyles.input}
      placeholder='What needs to be done'
      placeholderTextColor={colors.textMuted} 
      onChangeText={setNewtodo}
      onSubmitEditing={handleAddTodo}
      multiline
      value={newtodo}
      />
      <TouchableOpacity
      onPress={handleAddTodo}
      activeOpacity={0.8}
      disabled={!newtodo.trim()}
      >
        <LinearGradient 
        colors={newtodo.trim() ? colors.gradients.primary : colors.gradients.muted}
        style={[homeStyles.input, !newtodo.trim() && homeStyles.addButtonDisabled]}
        >
          <Ionicons name='add' size={24} color={'#ffffff'}/>
        </LinearGradient>
      </TouchableOpacity>
    </View>
    </View>
  )
}

export default TodoInput