import PageMotion from "@/components/motionDivPresets";

const Home = () => {
  return (
    <PageMotion>
      <PinnedTools />
      <LastUsedTools />
      <AllTools />
    </PageMotion>
  );
}


const PinnedTools = () => {
  return (
    <div>
      Pinned tools
    </div>
  );
}

const LastUsedTools = () => {
  return (
    <div>
      Last used tools
    </div>
  );
}

const AllTools = () => {
  return (
    <div>
      All tools
    </div>
  );
}


export default Home