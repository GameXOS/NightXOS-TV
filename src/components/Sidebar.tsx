import type { CategoryFilter, Channel, CountryFilter } from '../types';
import { CATEGORY_FILTERS, COUNTRY_FILTERS } from '../data/channels';
import { getChannelInitials } from '../utils/m3u';

interface SidebarProps {
  query: string;
  onQueryChange: (value: string) => void;
  filter: CategoryFilter;
  onFilterChange: (filter: CategoryFilter) => void;
  countryFilter: CountryFilter;
  onCountryFilterChange: (country: CountryFilter) => void;
  visibleChannels: Channel[];
  totalCount: number;
  selectedChannel: Channel | null;
  onSelectChannel: (channel: Channel) => void;
}

export function Sidebar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  countryFilter,
  onCountryFilterChange,
  visibleChannels,
  totalCount,
  selectedChannel,
  onSelectChannel
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Channel browser">
      <header className="brand-card">
        <img
          src="/assets/theoneos-logo.svg"
          alt="TheOneOS logo"
          className="brand-logo"
        />
        <div>
          <p className="eyebrow">TheOneOS IPTV Player</p>
          <h1>Türksat 4A TV Hub</h1>
        </div>
      </header>

      <section className="search-panel" aria-labelledby="search-title">
        <h2 id="search-title">Find channels</h2>
        <label className="sr-only" htmlFor="channel-search">
          Search by channel name, country, genre, or language
        </label>
        <input
          id="channel-search"
          type="search"
          placeholder="Search TRT, CNN, Bahrain, IRIB, Iraq…"
          autoComplete="off"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <div className="filter-row" role="list" aria-label="Country filters">
          {COUNTRY_FILTERS.map((item) => (
            <button
              key={item.value}
              className={`chip${countryFilter === item.value ? ' is-active' : ''}`}
              data-country={item.value}
              type="button"
              onClick={() => onCountryFilterChange(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="filter-row" role="list" aria-label="Channel category filters">
          {CATEGORY_FILTERS.map((item) => (
            <button
              key={item.value}
              className={`chip${filter === item.value ? ' is-active' : ''}`}
              data-filter={item.value}
              type="button"
              onClick={() => onFilterChange(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="channel-list-panel" aria-labelledby="channels-title">
        <div className="panel-heading">
          <h2 id="channels-title">Channels</h2>
          <span id="channel-count">
            {visibleChannels.length}/{totalCount}
          </span>
        </div>
        <div id="channel-list" className="channel-list" role="listbox" aria-label="TV channel list">
          {visibleChannels.map((channel) => {
            const isSelected = selectedChannel?.name === channel.name;
            const subtitle = [channel.country, channel.language, channel.note || 'Ready to play']
              .filter(Boolean)
              .join(' • ');
            return (
              <button
                key={channel.name}
                className={`channel-item${isSelected ? ' is-selected' : ''}`}
                data-name={channel.name}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => onSelectChannel(channel)}
              >
                <span className="channel-logo" aria-hidden="true">
                  {getChannelInitials(channel.name)}
                </span>
                <span className="channel-copy">
                  <strong>{channel.name}</strong>
                  <small>{subtitle}</small>
                </span>
                <span className="channel-badge">{channel.category}</span>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
