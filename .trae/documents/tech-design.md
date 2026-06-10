## 1. 架构设计

```mermaid
graph TB
    subgraph "前端 (Client)"
        A["React 应用层"]
        B["3D 渲染层 (R3F)"]
        C["状态管理层 (Zustand)"]
        D["UI 组件层 (Tailwind)"]
    end
    subgraph "数据与逻辑"
        E["城市生成算法"]
        F["参数配置模型"]
        G["截图导出工具"]
    end
    A --> C
    A --> D
    B --> E
    B --> F
    C --> F
    D --> C
    E --> F
    G --> B
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **3D 引擎**：three + @react-three/fiber + @react-three/drei + @react-three/postprocessing
- **样式方案**：tailwindcss@3 + CSS 自定义属性
- **状态管理**：zustand
- **图标库**：lucide-react
- **后端**：无（纯前端应用）
- **数据库**：无

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| `/` | 主页面（城市生成器 + 参数面板 + 工具栏） |

## 4. 数据模型

### 4.1 城市生成参数模型

```typescript
interface CityParams {
  density: number           // 建筑密度 0-100 (%)
  maxHeight: number         // 最大建筑高度 (米)
  minHeight: number         // 最小建筑高度 (米)
  style: BuildingStyle      // 建筑风格
  roadWidth: number         // 道路宽度
  gridSize: number          // 街区网格大小 (N×N)
  seed: number              // 随机种子，保证可复现
}

type BuildingStyle = 'glass' | 'brick' | 'concrete' | 'mixed' | 'cyberpunk'

interface BuildingData {
  position: [number, number, number]
  width: number
  depth: number
  height: number
  color: string
  style: BuildingStyle
  windowLights: boolean
}
```

### 4.2 状态 Store 定义

```typescript
interface CityState {
  params: CityParams
  buildings: BuildingData[]
  isGenerating: boolean
  setParams: (partial: Partial<CityParams>) => void
  generateCity: () => void
  regenerate: () => void
  takeScreenshot: () => void
}
```

## 5. 目录结构

```
src/
├── components/
│   ├── CityScene.tsx          # 3D 城市场景主组件
│   ├── Buildings.tsx          # 建筑群实例化渲染
│   ├── Ground.tsx             # 地面与道路
│   ├── Sky.tsx                # 天空与环境
│   ├── ControlPanel.tsx       # 参数控制面板
│   ├── Toolbar.tsx            # 顶部工具栏
│   ├── SliderControl.tsx      # 滑块控制组件
│   └── StylePicker.tsx        # 风格选择器
├── hooks/
│   ├── useCityGenerator.ts    # 城市生成算法 Hook
│   └── useScreenshot.ts       # 截图导出 Hook
├── store/
│   └── useCityStore.ts        # Zustand 状态管理
├── utils/
│   ├── noise.ts               // 噪声函数（用于高度分布）
│   ├── colors.ts              // 颜色调色板工具
│   └── buildingStyles.ts      // 建筑风格配置
├── types/
│   └── city.ts                // 类型定义
├── pages/
│   └── Home.tsx               // 主页面
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 关键技术实现点

### 6.1 程序化城市生成
- 使用多层噪声函数（Perlin/Simplex）控制建筑高度分布，中心高四周低
- 网格化街区划分，道路将地块分割为 N×N 街区
- 每个街区内根据密度参数随机生成 1-3 栋建筑
- 建筑尺寸随机但限制在合理范围，避免过扁或过高

### 6.2 性能优化
- 使用 `InstancedMesh` 批量渲染同风格建筑，减少 Draw Call
- 建筑几何采用简单 BoxGeometry，避免复杂模型
- LOD（Level of Detail）可根据距离降低远处建筑细节
- 控制总建筑数量在 500-1500 栋以内

### 6.3 建筑风格系统
- **玻璃幕墙**：高反射率蓝色/青色系材质，发光窗户
- **砖墙**：低反射率红棕色调，凹凸纹理
- **混凝土**：灰色系，粗糙表面
- **混合**：随机分配以上风格
- **赛博朋克**：高饱和度霓虹色，大量自发光

### 6.4 截图导出
- 使用 `renderer.domElement.toDataURL('image/png')` 获取 Canvas 数据
- 支持 2x 倍率超采样导出高清图
- 导出前暂停动画，保证画面清晰
