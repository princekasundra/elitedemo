/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View ,FlatList,Image,Text, TouchableOpacity} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
    useEffect(() => {
        const fetchProducts = async () => {
          try {
            const response = await fetch('https://fakestoreapi.com/products');
            const data = await response.json();
            console.log("DATA:::",data);
            
            setData(data);
          } catch (error) {
            console.error("Error fetching products:", error);
          } finally {
            setLoading(false);
          }
        };

        fetchProducts();
      }, []);
      const ItemSeparator = () => {
  return <View style={{height: 1,
    backgroundColor: '#ccc', 
    width: '90%',alignSelf:'center'}} />;
};
  return (
    <View style={styles.container}>
     <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={ItemSeparator} 
          renderItem={({ item }) => (
            <>
            {console.log("IMAGE:::",item.image)
            }
            <View style={{marginTop:4,marginBottom:8,marginLeft:8,marginRight:8,borderRadius:4,flexDirection:'row', }}>
              <View style={{width:"15%",}}>

              <Image source={{ uri: item.image }} style={{height:50,width:50,marginLeft:4,marginTop:4}} />
              </View>
              <View style={{width:"70%"
              }}>

              <Text style={{marginLeft:8}}>{item.title}</Text>
              <Text style={{marginLeft:8}}>${item.price}</Text>
              </View>
              <View style={{justifyContent:'center',alignItems:'center'}}>
                <TouchableOpacity style={{borderWidth:1,backgroundColor:"#0f8fd9ff",borderRadius:4,marginTop:4
                }}>
                  <Text> Add + </Text>
                </TouchableOpacity>
              </View>
            </View>
            </>
          )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop:50
  },
});

export default App;
