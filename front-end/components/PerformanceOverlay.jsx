import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Sentry from 'sentry-expo';
import { useAppStartTime } from '../hooks/useAppStartTime';

export default function PerformanceOverlay() {
  const [visible, setVisible] = useState(__DEV__);
  const [stats, setStats] = useState({
    fps: 60,
    renderCount: 0,
    lastRenderTime: 0,
    uptime: 0,
  });
  const [expanded, setExpanded] = useState(false);
  const [minimized, setMinimized] = useState(false);
  
  const tti = useAppStartTime();
  
  const frameTimestamps = useRef([]);
  const renderCount = useRef(0);
  const startTime = useRef(Date.now());
  const lastFrameTime = useRef(Date.now());

  useEffect(() => {
    if (!visible) return;

    let animationFrameId;
    
    const measureFPS = () => {
      const now = Date.now();
      const delta = now - lastFrameTime.current;
      
      frameTimestamps.current.push(now);
      frameTimestamps.current = frameTimestamps.current.filter(
        timestamp => now - timestamp < 1000
      );
      
      const currentFPS = frameTimestamps.current.length;
      
      renderCount.current++;
      lastFrameTime.current = now;
      
      setStats({
        fps: currentFPS,
        renderCount: renderCount.current,
        lastRenderTime: delta,
        uptime: Math.floor((now - startTime.current) / 1000),
      });
      
      if (currentFPS < 30 && renderCount.current > 60) {
        Sentry.Native.captureMessage('Low FPS detected', {
          level: 'warning',
          extra: {
            fps: currentFPS,
            renderTime: delta,
          },
        });
      }
      
      animationFrameId = requestAnimationFrame(measureFPS);
    };
    
    animationFrameId = requestAnimationFrame(measureFPS);
    
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [visible]);

  if (!visible) return null;

  const getFPSColor = (fps) => {
    if (fps >= 55) return '#4CAF50';
    if (fps >= 30) return '#FF9800';
    return '#F44336';
  };

  const getTTIColor = (tti) => {
    if (!tti) return '#999';
    if (tti < 2000) return '#4CAF50';
    if (tti < 3000) return '#FF9800';
    return '#F44336';
  };

  if (minimized) {
    return (
      <TouchableOpacity
        style={styles.minimizedBubble}
        onPress={() => setMinimized(false)}
      >
        <MaterialCommunityIcons name="speedometer" size={24} color="#fff" />
        <Text style={[styles.miniFPS, { color: getFPSColor(stats.fps) }]}>
          {stats.fps}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerContent}
          onPress={() => setExpanded(!expanded)}
        >
          <MaterialCommunityIcons name="speedometer" size={20} color="#fff" />
          <MaterialCommunityIcons 
            name={expanded ? "chevron-down" : "chevron-up"} 
            size={20} 
            color="#fff" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.minimizeButton}
          onPress={() => setMinimized(true)}
        >
          <MaterialCommunityIcons name="minus" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {expanded && (
        <View style={styles.details}>
          <View style={styles.row}>
            <Text style={styles.label}>Frame Time:</Text>
            <Text style={styles.value}>{stats.lastRenderTime.toFixed(1)}ms</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Total Renders:</Text>
            <Text style={styles.value}>{stats.renderCount}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>TTI:</Text>
            <Text style={[styles.value, { color: getTTIColor(tti) }]}>
              {tti ? `${(tti / 1000).toFixed(2)}s` : 'Measuring...'}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Uptime:</Text>
            <Text style={styles.value}>
              {Math.floor(stats.uptime / 60)}m {stats.uptime % 60}s
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              const report = {
                fps: stats.fps,
                renderCount: stats.renderCount,
                frameTime: stats.lastRenderTime,
                tti: tti,
                uptime: stats.uptime,
                timestamp: new Date().toISOString(),
              };
              console.log('📊 Performance Report:', report);
              
              Sentry.Native.addBreadcrumb({
                category: 'performance',
                message: 'Performance report logged',
                data: report,
                level: 'info',
              });
            }}
          >
            <Text style={styles.buttonText}>Log Report</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    borderRadius: 12,
    padding: 12,
    zIndex: 9999,
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  minimizeButton: {
    padding: 4,
    marginLeft: 8,
  },
  fps: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  details: {
    marginTop: 12,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#aaa',
    fontSize: 12,
  },
  value: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#62397d',
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
  },
  minimizedBubble: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
  miniFPS: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
  },
});