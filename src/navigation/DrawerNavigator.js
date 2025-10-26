// 🧠 DrawerNavigator.js
// Defines drawer navigation setup.
// The drawer will show form names fetched from DB dynamically.
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../screens/HomeScreen";
import FormScreen from "../screens/FormScreen";
import { tableList } from "../database/tableList";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen name="Home" component={HomeScreen} />
      {tableList.map((table, index) => (
        <Drawer.Screen
          key={index}
          name={table.name}
          component={FormScreen}
          initialParams={{ tableName: table.name }}
        />
      ))}
    </Drawer.Navigator>
  );
}
