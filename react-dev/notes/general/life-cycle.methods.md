## Life Cycle Phases

1. Mounting - When an instance of a component is being created and inserted into the DOM
   - constructor, static getDerivedStateFromProps, render and componentDidMount

2. Updating - When a component is being re-rendered as a result of changes to either its props or state
   - static getDerivedStateFromProps, shouldComponentUpdate, render, getSnapshotBeforeUpdate, componentDidUpdate

3. Unmounting - When a component is being removed from the DOM
   - componentWillUnmount

4. Error Handling - When there is an error during rendering in a life cycle method or in the constructor of any child componen
   - static getDerivedStateFromError, componentDidCatch
