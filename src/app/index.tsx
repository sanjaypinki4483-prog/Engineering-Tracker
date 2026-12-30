
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
type Trade = {
  id: string;
  code: string;
  name: string;
  icon: string;
  intro: string;
  why: string[];
  eligibility: string[];
  subjects: string[];
  skills: string[];
};
const trades: Trade[] = [
  {
    id: "cse",
    code: "CSE",
    name: "Computer Science & Engineering",
    icon: "💻",
    intro: "Learn how computers, software and programming solve real-world problems.",
    why: [
      "Software and technology careers",
      "Artificial Intelligence and Data Science",
      "Cybersecurity and Cloud Computing",
      "Build apps and websites",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Mathematics for regular B.Tech (subject to admission rules).",
      "Diploma holders may qualify for lateral entry.",
      "Check the latest institution admission requirements.",
    ],
    subjects: [
      "C and C++",
      "Python and Java",
      "Data Structures and Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Artificial Intelligence",
      "Cybersecurity",
      "Web Development",
    ],
    skills: [
      "Programming",
      "Logical thinking",
      "Problem-solving",
      "Database management",
      "Web and app development",
    ],
  },
  {
    id: "it",
    code: "IT",
    name: "Information Technology",
    icon: "🌐",
    intro: "Learn how software, networks and digital systems manage information.",
    why: [
      "Software and web development",
      "Networking and cybersecurity",
      "Cloud computing",
      "Database management",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Mathematics for regular B.Tech (subject to admission rules).",
      "Diploma holders may qualify for lateral entry.",
      "Check institution admission requirements.",
    ],
    subjects: [
      "C and C++",
      "Python and Java",
      "Data Structures",
      "DBMS",
      "Computer Networks",
      "Operating Systems",
      "Web Technologies",
      "Cloud Computing",
      "Cybersecurity",
    ],
    skills: [
      "Programming",
      "Networking",
      "Database management",
      "Website development",
      "Cloud computing",
    ],
  },
  {
    id: "ece",
    code: "ECE",
    name: "Electronics & Communication Engineering",
    icon: "📡",
    intro: "Explore electronic devices, circuits and communication technologies.",
    why: [
      "Electronics and telecommunications",
      "Robotics and automation",
      "Semiconductor technology",
      "Embedded systems and IoT",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Mathematics for regular B.Tech (subject to admission rules).",
      "Diploma holders may qualify for lateral entry.",
      "Check institution admission requirements.",
    ],
    subjects: [
      "Basic Electronics",
      "Digital Electronics",
      "Analog Electronics",
      "Microprocessors",
      "Communication Systems",
      "Signals and Systems",
      "VLSI Design",
      "Embedded Systems",
      "IoT",
    ],
    skills: [
      "Circuit design",
      "Circuit troubleshooting",
      "C and Python programming",
      "Microcontroller programming",
      "PCB design",
    ],
  },
  {
    id: "me",
    code: "ME",
    name: "Mechanical Engineering",
    icon: "⚙️",
    intro: "Study the design, development and manufacturing of machines.",
    why: [
      "Manufacturing and automobile industries",
      "Machines and product design",
      "Robotics and automation",
      "Aerospace and energy industries",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Mathematics for regular B.Tech (subject to admission rules).",
      "Diploma holders may qualify for lateral entry.",
      "Check institution admission requirements.",
    ],
    subjects: [
      "Engineering Mechanics",
      "Engineering Drawing",
      "Thermodynamics",
      "Fluid Mechanics",
      "Strength of Materials",
      "Manufacturing Technology",
      "Machine Design",
      "CAD and CAM",
    ],
    skills: [
      "Mechanical drawing",
      "CAD software",
      "3D modelling",
      "Manufacturing fundamentals",
      "Problem-solving",
    ],
  },
  {
    id: "ee",
    code: "EE",
    name: "Electrical Engineering",
    icon: "⚡",
    intro: "Study electrical energy generation, transmission and distribution.",
    why: [
      "Power generation and distribution",
      "Solar and wind energy",
      "Electric vehicle technology",
      "Industrial automation",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Mathematics for regular B.Tech (subject to admission rules).",
      "Diploma holders may qualify for lateral entry.",
      "Check institution admission requirements.",
    ],
    subjects: [
      "Basic Electrical Engineering",
      "Circuit Theory",
      "Electrical Machines",
      "Power Systems",
      "Control Systems",
      "Power Electronics",
      "Renewable Energy",
      "Electric Vehicle Technology",
    ],
    skills: [
      "Circuit analysis",
      "Electrical machines",
      "Power systems",
      "Equipment maintenance",
      "PLC fundamentals",
    ],
  },
  {
    id: "ce",
    code: "CE",
    name: "Civil Engineering",
    icon: "🏗️",
    intro: "Learn to plan, design and construct buildings, roads and bridges.",
    why: [
      "Construction and infrastructure projects",
      "Buildings, roads and bridges",
      "Government and private-sector careers",
      "Urban planning and development",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Mathematics for regular B.Tech (subject to admission rules).",
      "Diploma holders may qualify for lateral entry.",
      "Check institution admission requirements.",
    ],
    subjects: [
      "Building Materials",
      "Surveying",
      "Structural Analysis",
      "Concrete Technology",
      "Geotechnical Engineering",
      "Transportation Engineering",
      "Environmental Engineering",
      "Construction Management",
    ],
    skills: [
      "AutoCAD",
      "Building design and drafting",
      "Surveying",
      "Construction planning",
      "Quantity estimation",
    ],
  },
];

export default function Index() {
 const [page, setPage] = useState("login");
 const [isLoaded, setIsLoaded] = useState(false);
const [userName, setUserName] = useState("");
const [mobile, setMobile] = useState("");
const [selected, setSelected] = useState<Trade | null>(null);

// CRUD OPERATIONS
const [tradeList, setTradeList] = useState<Trade[]>(trades);
const [searchText, setSearchText] = useState("");
const [showForm, setShowForm] = useState(false);
const [editingId, setEditingId] = useState<string | null>(null);

const [formCode, setFormCode] = useState("");
const [formName, setFormName] = useState("");
const [formIntro, setFormIntro] = useState("");
// LOAD SAVED DATA
useEffect(() => {
  const loadData = async () => {
    try {
      const savedTrades = await AsyncStorage.getItem("savedTrades");
      const savedLogin = await AsyncStorage.getItem("savedLogin");

      if (savedTrades) {
        setTradeList(JSON.parse(savedTrades));
      }

      if (savedLogin) {
        const loginData = JSON.parse(savedLogin);

        setUserName(loginData.userName);
        setMobile(loginData.mobile);
        setPage("welcome");
      }
    } catch (error) {
      console.log("Loading error:", error);
    } finally {
      setIsLoaded(true);
    }
  };

  loadData();
}, []);

// SAVE BRANCH RECORDS
useEffect(() => {
  if (!isLoaded) return;

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(
        "savedTrades",
        JSON.stringify(tradeList)
      );
    } catch (error) {
      console.log("Saving error:", error);
    }
  };

  saveData();
}, [tradeList, isLoaded]);

  const renderList = (items: string[]) =>
  items.map((item, index) => (
    <View style={styles.bulletRow} key={index}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.bulletText}>{item}</Text>
    </View>
  ));

    // SEARCH OPERATION
const filteredTrades = tradeList.filter((trade) =>
  trade.name.toLowerCase().includes(searchText.toLowerCase()) ||
  trade.code.toLowerCase().includes(searchText.toLowerCase())
);

// OPEN ADD FORM
const openAddForm = () => {
  setEditingId(null);
  setFormCode("");
  setFormName("");
  setFormIntro("");
  setShowForm(true);
};

// OPEN UPDATE FORM
const openEditForm = (trade: Trade) => {
  setEditingId(trade.id);
  setFormCode(trade.code);
  setFormName(trade.name);
  setFormIntro(trade.intro);
  setShowForm(true);
};

// ADD AND UPDATE OPERATION
const saveTrade = () => {
  if (
    !formCode.trim() ||
    !formName.trim() ||
    !formIntro.trim()
  ) {
    Alert.alert("Required", "Please fill in all fields.");
    return;
  }

  if (editingId) {
    // UPDATE EXISTING BRANCH
    setTradeList((previous) =>
      previous.map((trade) =>
        trade.id === editingId
          ? {
              ...trade,
              code: formCode.trim().toUpperCase(),
              name: formName.trim(),
              intro: formIntro.trim(),
            }
          : trade
      )
    );

    Alert.alert("Success", "Branch updated successfully!");
  } else {
    // ADD NEW BRANCH
    const newTrade = {
      id: `custom-${Date.now()}`,
      code: formCode.trim().toUpperCase(),
      name: formName.trim(),
      icon: "🎓",
      intro: formIntro.trim(),
      why: ["Explore opportunities in this branch."],
      eligibility: ["Check the latest admission requirements."],
      subjects: ["Add relevant subjects."],
      skills: ["Add relevant skills."],
    };

    setTradeList((previous) => [
      ...previous,
      newTrade,
    ]);

    Alert.alert("Success", "New branch added successfully!");
  }

  setShowForm(false);
  setEditingId(null);
  setSearchText("");
};

// DELETE OPERATION
const deleteTrade = (id: string, name: string) => {
  Alert.alert(
    "Delete Branch",
    `Are you sure you want to delete ${name}?`,
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setTradeList((previous) =>
            previous.filter((trade) => trade.id !== id)
          );

          Alert.alert(
            "Deleted",
            "Branch deleted successfully!"
          );
        },
      },
    ]
  );
};

  
  if (!isLoaded) {
  return (
    <SafeAreaView style={styles.safe}>
      <Text style={{ color: "#FFFFFF", textAlign: "center", marginTop: 50 }}>
        Loading your data...
      </Text>
    </SafeAreaView>
  );
}

 return (
  <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" />

    {/* COMMON HEADER */}
    <View style={styles.header}>
      <Text style={styles.logo}>
        ENGINEERING{" "}
        <Text style={styles.logoBlue}>TRACKER</Text>
      </Text>

      <Text style={styles.tagline}>
        YOUR FUTURE, YOUR PATH.
      </Text>
    </View>

      {/* PAGE 1 - LOGIN */}
      {page === "login" && (
        <ScrollView contentContainerStyle={styles.page}>
          <View style={styles.hero}>
            <Text style={styles.heroIcons}>👤</Text>

            <Text style={styles.heroTitle}>
              LOGIN PAGE
            </Text>

            <Text style={styles.heroCaption}>
              Enter your details to continue
            </Text>
          </View>

          <Text style={styles.eyebrow}>
            WELCOME TO ENGINEERING TRACKER
          </Text>

          <Text style={styles.welcome}>
            Let's Get{"\n"}
            <Text style={styles.blue}>Started!</Text>
          </Text>

          <Text style={styles.intro}>
            Please enter your name and mobile number.
          </Text>

          <Text style={styles.detailHeading}>
            Your Name
          </Text>

          <TextInput
            placeholder="Enter your full name"
            placeholderTextColor="#8998B0"
            value={userName}
            onChangeText={setUserName}
            style={{
              backgroundColor: "#111D34",
              borderWidth: 1,
              borderColor: "#354A70",
              borderRadius: 12,
              padding: 15,
              color: "#FFFFFF",
              marginTop: 10,
              fontSize: 15,
            }}
          />

          <Text style={[styles.detailHeading, { marginTop: 25 }]}>
            Mobile Number
          </Text>

          <TextInput
            placeholder="Enter 10-digit mobile number"
            placeholderTextColor="#8998B0"
            value={mobile}
            onChangeText={(value) =>
              setMobile(value.replace(/[^0-9]/g, "").slice(0, 10))
            }
            keyboardType="phone-pad"
            maxLength={10}
            style={{
              backgroundColor: "#111D34",
              borderWidth: 1,
              borderColor: "#354A70",
              borderRadius: 12,
              padding: 15,
              color: "#FFFFFF",
              marginTop: 10,
              fontSize: 15,
            }}
          />

          <TouchableOpacity
           style={[styles.buttonStyle, { marginTop: 12 }]}
            onPress={async () => {
  if (!userName.trim() || mobile.length !== 10) {
    Alert.alert(
      "Invalid Details",
      "Please enter your name and a valid 10-digit mobile number."
    );
    return;
  }

  try {
    await AsyncStorage.setItem(
      "savedLogin",
      JSON.stringify({
        userName: userName.trim(),
        mobile: mobile,
      })
    );

    setUserName(userName.trim());
    setPage("welcome");

  } catch (error) {
    Alert.alert(
      "Error",
      "Could not save login details."
    );
  }
}}
          >
            <Text style={styles.buttonTextStyle}>
              LOGIN & CONTINUE →
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* PAGE 2 - WELCOME */}
      {page === "welcome" && (
        <ScrollView contentContainerStyle={styles.page}>
          <View style={styles.hero}>
            <Text style={styles.heroIcons}>
              🏠　🎓　💡
            </Text>

            <Text style={styles.heroTitle}>
              WELCOME!
            </Text>

            <Text style={styles.heroCaption}>
              Your Future, Your Path.
            </Text>
          </View>

          <Text style={styles.eyebrow}>
            ENGINEERING TRACKER
          </Text>

          <Text style={styles.welcome}>
            Hello,{"\n"}
            <Text style={styles.blue}>
              {userName}!
            </Text>
          </Text>

          <Text style={styles.intro}>
            Welcome to Engineering Tracker.
            {"\n\n"}
            Explore different engineering branches
            and discover the right direction for
            your future.
          </Text>

          <View style={styles.infoPill}>
            <Text style={styles.infoPillText}>
              CSE • IT • ECE • ME • EE • CE
            </Text>
          </View>

          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => setPage("trades")}
          >
            <Text style={styles.buttonTextStyle}>
              EXPLORE ENGINEERING →
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

     {/* PAGE 3 - ALL TRADES */}
{page === "trades" && (
  <ScrollView contentContainerStyle={styles.page}>
    <TouchableOpacity
      style={styles.backButton}
      onPress={() => setPage("welcome")}
    >
      <Text style={styles.backText}>
        ← BACK TO WELCOME
      </Text>
    </TouchableOpacity>

    <Text style={styles.eyebrow}>
      EXPLORE YOUR FUTURE
    </Text>

    <Text style={styles.detailTitle}>
      Choose Your{"\n"}
      Engineering Trade
    </Text>

    <Text style={styles.intro}>
      Search, add, update or delete engineering branches.
    </Text>

    {/* SEARCH */}
    <TextInput
      style={styles.input}
      placeholder="Search by branch name or code..."
      placeholderTextColor="#8994A8"
      value={searchText}
      onChangeText={setSearchText}
    />

    {/* ADD BUTTON */}
    <TouchableOpacity
      style={styles.buttonStyle}
      onPress={openAddForm}
    >
      <Text style={styles.buttonTextStyle}>
        + ADD NEW BRANCH
      </Text>
    </TouchableOpacity>

    {/* ADD / UPDATE FORM */}
    {showForm && (
      <View style={styles.tradeCard}>
        <Text style={styles.tradeName}>
          {editingId ? "Update Branch" : "Add New Branch"}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Branch code (example: AI)"
          placeholderTextColor="#8994A8"
          value={formCode}
          onChangeText={setFormCode}
        />

        <TextInput
          style={styles.input}
          placeholder="Branch name"
          placeholderTextColor="#8994A8"
          value={formName}
          onChangeText={setFormName}
        />

        <TextInput
          style={styles.input}
          placeholder="Branch introduction"
          placeholderTextColor="#8994A8"
          value={formIntro}
          onChangeText={setFormIntro}
          multiline
        />

        <TouchableOpacity
          style={styles.buttonStyle}
          onPress={saveTrade}
        >
          <Text style={styles.buttonTextStyle}>
            {editingId ? "UPDATE BRANCH" : "SAVE BRANCH"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            setShowForm(false);
            setEditingId(null);
          }}
        >
          <Text style={styles.backText}>CANCEL</Text>
        </TouchableOpacity>
      </View>
    )}

    {/* VIEW BRANCHES */}
    <Text style={styles.eyebrow}>
      AVAILABLE BRANCHES
    </Text>

    {filteredTrades.length === 0 ? (
      <Text style={styles.intro}>
        No branches found.
      </Text>
    ) : (
      filteredTrades.map((trade) => (
        <View
          key={trade.id}
          style={styles.tradeCard}
        >
          <TouchableOpacity
            style={styles.tradeCopy}
            onPress={() => {
              setSelected(trade);
              setPage("details");
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.tradeIcon}>
              {trade.icon}
            </Text>

            <Text style={styles.tradeCode}>
              {trade.code}
            </Text>

            <Text style={styles.tradeName}>
              {trade.name}
            </Text>

            <Text style={styles.tradeLink}>
              View details →
            </Text>
          </TouchableOpacity>

          {/* UPDATE BUTTON */}
          <TouchableOpacity
  style={[styles.buttonStyle, { marginTop: 12 }]}
  onPress={() => openEditForm(trade)}
>
            <Text style={styles.buttonTextStyle}>
              EDIT
            </Text>
          </TouchableOpacity>

          {/* DELETE BUTTON */}
          <TouchableOpacity
  style={[styles.buttonStyle, { marginTop: 12 }]}
  onPress={() => deleteTrade(trade.id, trade.name)}
>
            <Text style={styles.buttonTextStyle}>
              DELETE
            </Text>
          </TouchableOpacity>
        </View>
      ))
    )}
  </ScrollView>
)}

      {/* PAGE 4 - SELECTED TRADE DETAILS */}
      {page === "details" && selected && (
        <ScrollView contentContainerStyle={styles.page}>
          <TouchableOpacity
            onPress={() => {
              setSelected(null);
              setPage("trades");
            }}
            style={styles.backButton}
          >
            <Text style={styles.backText}>
              ← ALL ENGINEERING TRADES
            </Text>
          </TouchableOpacity>

          <Text style={styles.detailIcon}>
            {selected.icon}
          </Text>

          <Text style={styles.eyebrow}>
            {selected.code} BRANCH GUIDE
          </Text>

          <Text style={styles.detailTitle}>
            {selected.name}
          </Text>

          <Text style={styles.intro}>
            {selected.intro}
          </Text>

          <View style={styles.detailCard}>
            <Text style={styles.detailHeading}>
              Why Choose This Branch?
            </Text>
            {renderList(selected.why)}
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailHeading}>
              Eligibility Criteria
            </Text>
            {renderList(selected.eligibility)}
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailHeading}>
              Main Subjects
            </Text>
            {renderList(selected.subjects)}
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailHeading}>
              Skills Required
            </Text>
            {renderList(selected.skills)}
          </View>

          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => {
              setSelected(null);
              setPage("trades");
            }}
          >
            <Text style={styles.buttonTextStyle}>
              EXPLORE OTHER TRADES →
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: "#1688E8",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
  },

  buttonTextStyle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  safe: {
    flex: 1,
    backgroundColor: "#080F20",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#263653",
  },
  logo: {
    color: "#F5F7FF",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 1,
  },
  logoBlue: {
    color: "#55C7FF",
  },
  tagline: {
    color: "#AAB7CC",
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 5,
  },
  page: {
    padding: 20,
    paddingBottom: 48,
  },
  hero: {
    minHeight: 220,
    borderRadius: 24,
    backgroundColor: "#426FBD",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    marginBottom: 26,
  },
  heroIcons: {
    fontSize: 29,
    marginBottom: 16,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: 2,
  },
  heroCaption: {
    color: "#E8F1FF",
    fontSize: 12,
    marginTop: 8,
  },
  heroIconsBottom: {
    fontSize: 23,
    marginTop: 25,
  },
  eyebrow: {
    color: "#AAB7CC",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 10,
  },
  welcome: {
    color: "#F5F7FF",
    fontSize: 32,
    lineHeight: 41,
    fontWeight: "800",
    textAlign: "center",
  },
  blue: {
    color: "#55C7FF",
  },
  intro: {
    color: "#AAB7CC",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 16,
    textAlign: "center",
  },
  infoPill: {
    alignSelf: "center",
    backgroundColor: "#172743",
    borderColor: "#354A70",
    borderWidth: 1,
    borderRadius: 25,
    paddingVertical: 9,
    paddingHorizontal: 14,
    marginTop: 4,
  },
  infoPillText: {
    color: "#D4E2F8",
    fontSize: 11,
  },
  sectionHeading: {
    color: "#F5F7FF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 34,
    marginBottom: 4,
  },
  tradeCard: {
  backgroundColor: "#111D34",
  borderWidth: 1,
  borderColor: "#293A59",
  borderRadius: 16,
  padding: 15,
  marginTop: 12,
},
  tradeIcon: {
    fontSize: 29,
    width: 55,
    textAlign: "center",
  },
  tradeCopy: {
  width: "100%",
},
  tradeCode: {
    color: "#55C7FF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  tradeName: {
    color: "#F5F7FF",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 4,
  },
  tradeLink: {
    color: "#55C7FF",
    fontSize: 12,
    marginTop: 7,
  },
  backButton: {
    paddingVertical: 12,
  },
  backText: {
    color: "#55C7FF",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },
  detailIcon: {
    fontSize: 40,
    marginTop: 10,
    marginBottom: 8,
  },
  detailTitle: {
    color: "#F5F7FF",
    fontSize: 27,
    fontWeight: "800",
    lineHeight: 35,
  },
  detailCard: {
    backgroundColor: "#111D34",
    borderWidth: 1,
    borderColor: "#293A59",
    borderRadius: 16,
    padding: 17,
    marginTop: 14,
  },
  detailHeading: {
    color: "#55C7FF",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: "row",
    marginTop: 7,
  },
  bullet: {
    color: "#55C7FF",
    marginRight: 9,
    fontSize: 16,
  },
    bulletText: {
    color: "#D5DEEE",
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },

  input: {
    backgroundColor: "#111D34",
    borderWidth: 1,
    borderColor: "#354A70",
    borderRadius: 12,
    padding: 14,
    color: "#FFFFFF",
    marginTop: 12,
    fontSize: 14,
  },
});