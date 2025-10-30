import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const EmployeeCard = ({ employee, onStatusChange, selectedStatus }) => {
  const statusOptions = ['Present', 'Absent', 'Late', 'Night'];
  
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{employee.name}</Text>
        <Text style={styles.id}>ID: {employee.employee_id}</Text>
      </View>
      <Text style={styles.department}>{employee.department}</Text>
      
      <View style={styles.statusContainer}>
        {statusOptions.map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.statusButton,
              selectedStatus === status && styles.selectedStatus
            ]}
            onPress={() => onStatusChange(employee.employee_id, status)}
          >
            <Text style={[
              styles.statusText,
              selectedStatus === status && styles.selectedStatusText
            ]}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  id: {
    fontSize: 14,
    color: '#666',
  },
  department: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginHorizontal: 2,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  selectedStatus: {
    backgroundColor: '#007AFF',
  },
  statusText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  selectedStatusText: {
    color: '#fff',
  },
});

export default EmployeeCard;