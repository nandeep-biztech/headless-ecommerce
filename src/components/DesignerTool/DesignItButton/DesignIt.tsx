import React from 'react'
import { Button } from '../../Utilities/Button'
import { DesignItProps } from './DesignIt.types'

const DesignIt = ({
  localization,
  cardTheme,
  handleClick
}: DesignItProps) => {
  return (
    cardTheme === 'default' ? (
      <Button
        type='button'
        title={localization.buttonTitle}
        className="btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900 flex items-center"
        onClick={(event) => handleClick(event)}
      >
        <i className="fa-solid fa-paintbrush me-2 text-sm"></i>{" "}
        <span>{localization.buttonTitle}</span>
      </Button>
    ) : (
      <div className="absolute top-14 right-3 xl:right-0 transition-all duration-300 ease-in xl:group-hover:right-3 group/color opacity-100 xl:opacity-0 xl:group-hover:opacity-100">
        <Button
          type='button'
          title={localization.buttonTitle}
          className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
          onClick={(event) => handleClick(event)}
        >
          <i className="fa-solid fa-pencil transition-all duration-300 ease-in group-hover/color:text-primary"></i>
        </Button>
      </div>
    )
  )
}

export default DesignIt
