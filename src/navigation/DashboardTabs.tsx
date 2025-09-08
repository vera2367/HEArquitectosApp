import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { DashboardTabParamList } from './types';

import ProyectosScreen from '../screens/proyectos/ProyectosScreen';
import DocumentosScreen from '../screens/documentos/DocumentosScreen';
import NotificacionesScreen from '../screens/notificaciones/NotificacionesScreen';
import PerfilScreen from '../screens/perfil/PerfilScreen';

const Tab = createBottomTabNavigator<DashboardTabParamList>();

export default function DashboardTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: string = 'folder-outline';
          if (route.name === 'Proyectos') iconName = 'folder-outline';
          else if (route.name === 'Documentos') iconName = 'document-text-outline';
          else if (route.name === 'Notificaciones') iconName = 'notifications-outline';
          else if (route.name === 'Perfil') iconName = 'person-outline';
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Proyectos" component={ProyectosScreen} />
      <Tab.Screen name="Documentos" component={DocumentosScreen} />
      <Tab.Screen name="Notificaciones" component={NotificacionesScreen} />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}
