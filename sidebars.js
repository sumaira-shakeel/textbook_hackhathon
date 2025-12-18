// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1 - The Robotic Nervous System (ROS 2)',
      items: [
        'module-1-the-robotic-nervous-system/index',
        'module-1-the-robotic-nervous-system/chapter-1-ros2-architecture',
        'module-1-the-robotic-nervous-system/chapter-2-rclpy-nodes',
        'module-1-the-robotic-nervous-system/chapter-3-urdf-modeling',
        'module-1-the-robotic-nervous-system/chapter-4-launch-files',
        'module-1-the-robotic-nervous-system/chapter-5-llm-robot-control',
      ],
    },
    {
      type: 'category',
      label: 'Module 2 - The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2-the-digital-twin/index',
        'module-2-the-digital-twin/chapter-6-digital-twins-overview',
        'module-2-the-digital-twin/chapter-7-gazebo-physics',
        'module-2-the-digital-twin/chapter-8-importing-urdf-models',
        'module-2-the-digital-twin/chapter-9-sensor-simulation',
        'module-2-the-digital-twin/chapter-10-unity-hri',
      ],
    },
    {
      type: 'category',
      label: 'Module 3 - The AI-Robot Brain (NVIDIA Isaac)',
      items: [
        'module-3-the-ai-robot-brain/index',
        'module-3-the-ai-robot-brain/chapter-11-isaac-sim-basics',
        'module-3-the-ai-robot-brain/chapter-12-perception-stack',
        'module-3-the-ai-robot-brain/chapter-13-nav2-navigation',
        'module-3-the-ai-robot-brain/chapter-14-reinforcement-learning',
        'module-3-the-ai-robot-brain/chapter-15-sim-to-real-transfer',
      ],
    },
    {
      type: 'category',
      label: 'Module 4 - Vision-Language-Action (VLA) Systems',
      items: [
        'module-4-vision-language-action-systems/index',
        'module-4-vision-language-action-systems/chapter-16-vla-overview',
        'module-4-vision-language-action-systems/chapter-17-speech-recognition',
        'module-4-vision-language-action-systems/chapter-18-llm-planning',
        'module-4-vision-language-action-systems/chapter-19-safety-constraints',
        'module-4-vision-language-action-systems/chapter-20-capstone-autonomous-humanoid',
      ],
    },
    {
      type: 'category',
      label: 'Activities',
      items: [
        'activities/module-1/index',
        'activities/module-2/index',
        'activities/module-3/index',
        'activities/module-4/index',
      ],
    },
    {
      type: 'category',
      label: 'References',
      items: [
        'references/index',
        'references/peer-reviewed',
      ],
    },
  ],
};

module.exports = sidebars;