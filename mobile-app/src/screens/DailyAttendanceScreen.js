import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import EmployeeCard from '../components/EmployeeCard';
import { api } from '../services/api';

const DailyAttendanceScreen = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadEmployees();
    loadAttendance();
  }, [selectedDate]);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await api.getAllEmployees();
      setEmployees(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const loadAttendance = async () => {
    try {
      const dateStr = selectedDate.toISOString().split('T')[0];
      const data = await api.getAttendanceByDate(dateStr);
      const attendanceMap = {};
      data.forEach(record => {
        if (record.status) {
          attendanceMap[record.employee_id] = record.status;
        }
      });
      setAttendance(attendanceMap);
    } catch (error) {
      Alert.alert('Error', 'Failed to load attendance');
    }
  };

  const handleStatusChange = async (employeeId, status) => {
    try {
      const dateStr = selectedDate.toISOString().split('T')[0];
      await api.punchAttendance({
        employee_id: employeeId,
        date: dateStr,
        status: status,
      });
      
      setAttendance(prev => ({
        ...prev,
        [employeeId]: status,
      }));
    } catch (error) {
      Alert.alert('Error', 'Failed to update attendance');
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderEmployee = ({ item }) => (
    <EmployeeCard
      employee={item}
      selectedStatus={attendance[item.employee_id]}
      onStatusChange={handleStatusChange}
    />
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Daily Attendance</Text>
        <View style={styles.dateButton}>
          <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
        </View>
      </View>

      <FlatList
        data={employees}
        renderItem={renderEmployee}
        keyExtractor={(item) => item.employee_id.toString()}
        showsVerticalScrollIndicator={false}
      />


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 50,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  dateButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  dateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default DailyAttendanceScreen;