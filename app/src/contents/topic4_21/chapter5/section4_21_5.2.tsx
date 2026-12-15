import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421w } from '../figures/Figures';

export default function OmittingTypes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">どの型も適当なモデルで実現できました。では逆に、ある型を実現しないモデルは作れるでしょうか。型が孤立していると、その式を満たす元が必ず現れるので、省略できません。孤立していなければ省略できる、というのが型省略定理です。</p>

            <p className="leading-relaxed">型を省略し尽くした小さなモデルと、型をすべて実現した大きなモデルは、理論の両端にあたります。この2つを比べることで、可算モデルの構造が見えてきます。この節では言語は可算とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">型省略定理</h2>

            <p className="leading-relaxed">まず、完全型に限らず、式の集合を省略することを考えます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (型の省略)">
                <p>式 <InlineMath math="\varphi(\bar{x})" /> の集合 <InlineMath math="p" /> に対し、モデル <InlineMath math="\mathcal{M}" /> に <InlineMath math="p" /> のすべての式を満たす組がないとき、<InlineMath math="\mathcal{M}" /> は <InlineMath math="p" /> を<b>省略</b>（omit）するという。<InlineMath math="T" /> と無矛盾な式 <InlineMath math="\theta(\bar{x})" /> で <InlineMath math="p" /> のすべての式 <InlineMath math="\varphi" /> について <InlineMath math="T \models \theta \to \varphi" /> となるものがあるとき、<InlineMath math="p" /> は<b>孤立</b>しているという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (省略できない型)">
                <p><InlineMath math="\theta" /> が <InlineMath math="p" /> を孤立させ、<InlineMath math="T" /> が完全なら、<InlineMath math="T \models \exists \bar{x} \, \theta" /> なので、どのモデルにも <InlineMath math="\theta" /> を満たす組がある。その組は <InlineMath math="p" /> を実現する。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理は、孤立していないことが省略できるための条件であることを述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (型省略定理)">
                <p>言語が可算で、<InlineMath math="T" /> と無矛盾な式の集合 <InlineMath math="p(\bar{x})" /> が孤立していないとき、<InlineMath math="p" /> を省略する <InlineMath math="T" /> の可算モデルがある。可算個の型についても同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可算個の新しい定数を加える。文の列 <InlineMath math="\sigma_n" /> と定数の組の列 <InlineMath math="\bar{c}_n" /> を全部並べ、<InlineMath math="T" /> に有限個の文を順に足して無矛盾な理論を伸ばす。各段で次の3つを行う。<InlineMath math="\sigma_n" /> か否定を加える。加えた文が <InlineMath math="\exists x \, \psi" /> の形なら、未使用の定数を証人にする <InlineMath math="\psi(d)" /> を加える。組 <InlineMath math="\bar{c}_n" /> に対し、ある <InlineMath math="\varphi \in p" /> で <InlineMath math="\neg \varphi(\bar{c}_n)" /> を加える（<InlineMath math="\bar{c}_n" /> に同じ定数があれば、以下の <InlineMath math="\theta" /> には対応する等式を加える）。</p>
                <p className="mt-2">3番目が可能であることを示す。それまでに加えた文の連言を <InlineMath math="\chi(\bar{c}_n, \bar{d})" /> とする。どの <InlineMath math="\varphi \in p" /> も <InlineMath math="\neg \varphi(\bar{c}_n)" /> と矛盾するなら、<InlineMath math="T \models \chi(\bar{x}, \bar{y}) \to \varphi(\bar{x})" /> となる。すると <InlineMath math="\theta(\bar{x}) = \exists \bar{y} \, \chi(\bar{x}, \bar{y})" /> が <InlineMath math="p" /> を孤立させてしまう。</p>
                <p className="mt-2">こうして得た完全なヘンキン理論の項モデル（完全性定理の構成）は可算で、すべての元は定数で表され、どの定数の組も <InlineMath math="p" /> を満たさない。可算個の型は、段階に型の番号も並べればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を算術の型に使うと、標準モデルの特徴づけが見えます。</p>

            <ContentBox type="example" title="Example 5.2-2 (超準でない算術の模型)">
                <p><InlineMath math="\mathrm{Th}(\mathbb{N})" /> で「<InlineMath math="x" /> はどの数項とも異なる」という式の集合 <InlineMath math="p(x) = \{ x \neq \overline{n} \}" /> を考える。満たせる式 <InlineMath math="\theta(x)" /> は最小の解をもち、それは数項なので、<InlineMath math="p" /> は孤立していない。省略するモデルは標準モデル <InlineMath math="\mathbb{N}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素モデルと飽和モデル</h2>

            <p className="leading-relaxed">両端のモデルを定義します。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (素モデルと飽和モデル)">
                <p><InlineMath math="T" /> のモデル <InlineMath math="\mathcal{M}" /> が、すべての <InlineMath math="T" /> のモデルに初等埋め込みできるとき<b>素モデル</b>（prime model）という。<InlineMath math="\mathcal{M}" /> のすべての組 <InlineMath math="\bar{a}" /> の型 <InlineMath math="\mathrm{tp}(\bar{a})" /> が孤立しているとき<b>原子的</b>（atomic）という。基数 <InlineMath math="\kappa" /> に対し、<InlineMath math="|A| \lt \kappa" /> であるすべての <InlineMath math="A \subseteq M" /> 上の型がすべて <InlineMath math="\mathcal{M}" /> で実現されるとき <b><InlineMath math="\kappa" /> 飽和</b>（<InlineMath math="\kappa" />-saturated）といい、<InlineMath math="|M|" /> 飽和のとき<b>飽和</b>（saturated）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (稠密な順序の場合)">
                <p><InlineMath math="(\mathbb{Q}, \lt)" /> は DLO の素モデルで、原子的でかつ飽和である。どの DLO のモデルにも順序を保って埋め込め、量化子消去によりその埋め込みは初等的である。飽和であるのは、有限個の元の上の切断がすべて有理数で実現されるからである。<InlineMath math="\mathbb{R}" /> は <InlineMath math="\mathbb{Q}" /> より大きいが、<InlineMath math="A" /> が可算で <InlineMath math="\kappa = \aleph_1" /> の場合の飽和性はもたない。たとえば <InlineMath math="\mathbb{N}" /> より大きいという型を実現しない。</p>
            </ContentBox>

            <p className="leading-relaxed">両端のモデルについて、存在と一意性を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (存在と一意性)">
                <p>言語が可算で <InlineMath math="T" /> が完全とする。</p>
                <p className="mt-2">(1) 可算な原子的モデルは素モデルで、2つは同型である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="n" /> で <InlineMath math="S_n(T)" /> が可算なら、可算な飽和モデルがあり、2つは同型である。</p>
                <p className="mt-2">(3) 同じ大きさの飽和モデルは、初等同値ならば同型である（言語の大きさは問わない）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\mathcal{M}" /> を可算な原子的モデルとする。元を1つずつ並べ、<InlineMath math="\bar{a}" /> の型が孤立することを使って、<InlineMath math="\mathrm{tp}(\bar{a}, a)" /> の孤立式 <InlineMath math="\theta(\bar{x}, y)" /> をとる。埋め込み先 <InlineMath math="\mathcal{N}" /> で <InlineMath math="\bar{a}" /> の像を <InlineMath math="\bar{b}" /> とすると、型が同じなので <InlineMath math="\exists y \, \theta(\bar{b}, y)" /> が真で、その証人を <InlineMath math="a" /> の像にすれば型が保たれる。これを繰り返して初等埋め込みが得られる。2つの原子的モデルの間では、両方の元を交互に扱う往復で同型になる。</p>
                <p className="mt-2">(2) 可算な飽和モデルは、各有限集合上の型が <InlineMath math="S_{n+k}(T)" /> の元に対応して可算個なので、コンパクト性と初等鎖で、すべてを順に実現して作れる。2つの可算飽和モデルは、型を保つ部分写像を往復で延ばすと同型になる。</p>
                <p className="mt-2">(3) 大きさ <InlineMath math="\kappa" /> の2つのモデルの元を長さ <InlineMath math="\kappa" /> の列に並べ、超限的な往復を行う。各段の定義域は大きさが <InlineMath math="\kappa" /> 未満なので、飽和性により次の元の型が相手の側で実現でき、極限では合併をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代数閉体では、両端のモデルが超越次数で区別できます。</p>

            <ContentBox type="example" title="Example 5.2-4 (飽和の確認)">
                <p><InlineMath math="\mathrm{ACF}_0" /> の可算飽和モデルは、超越次数が <InlineMath math="\aleph_0" /> の可算な代数閉体である。超越次数が有限だと、有限個の元の上の超越元の型が実現されないからである。素モデルは超越次数 <InlineMath math="0" /> の、代数的数の体である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>代数閉体のモデルの序列。素モデルは超越次数が <InlineMath math="0" />、可算飽和モデルは超越次数が <InlineMath math="\aleph_0" /></>}>
                <Fig421w />
            </Figure>

            <p className="leading-relaxed">可算なモデルがすべて同型になる理論は、型空間の条件で特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (リル＝ナルゼウスキの定理)">
                <p>言語が可算で、<InlineMath math="T" /> が無限モデルをもつ完全な理論とする。次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="T" /> は <InlineMath math="\aleph_0" /> 圏的である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="n" /> で <InlineMath math="S_n(T)" /> は有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) なら、<InlineMath math="S_n(T)" /> はハウスドルフで有限なので、各点が孤立する。すると、どの可算モデルも原子的であり、上の (1) により同型である。</p>
                <p className="mt-2">(2) が成り立たないとする。ある <InlineMath math="n" /> で <InlineMath math="S_n(T)" /> が無限なら、コンパクトなので孤立していない型 <InlineMath math="p" /> がある。型省略定理により <InlineMath math="p" /> を省略する可算モデルがあり、型の実現により <InlineMath math="p" /> を実現する可算モデルもある。これらは同型でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可算圏性の定理を2つの理論に当てはめてみます。</p>

            <ContentBox type="example" title="Example 5.2-5 (可算圏的な理論の例)">
                <p>DLO は <InlineMath math="S_n(T)" /> が有限（<InlineMath math="n" /> 個の元の大小関係の型は有限個）なので <InlineMath math="\aleph_0" /> 圏的である。<InlineMath math="\mathrm{ACF}_0" /> は、超越次数の異なる可算モデルがあり、実際 <InlineMath math="S_1(T)" /> は、各有理数係数の既約多項式の型を含んで無限である。</p>
            </ContentBox>

            <p className="leading-relaxed">可算モデルの個数には、不思議な制限があります。</p>

            <ContentBox type="remark" title="モデルの個数">
                <p>可算な完全理論の可算モデルの個数は、<InlineMath math="1" />、または <InlineMath math="3" /> 以上です。ちょうど <InlineMath math="2" /> にはなりません。これはヴォートの定理です。可算モデルが可算個か連続体の個数かという「ヴォートの予想」は、長く未解決の問題です。</p>
            </ContentBox>

            <p className="leading-relaxed">型の実現と省略が、モデルの構造を決めることが分かりました。</p>

            <p className="leading-relaxed">この節の結果を合わせると、可算モデルの構造は型空間の大きさで大きく分かれます。型が有限個なら1種類、可算個なら素モデルと飽和モデルの間に広がり、非可算個なら可算飽和モデルは存在しません。</p>

            <p className="leading-relaxed">次の節では、型の個数そのものを理論の性質として調べていきます。型が少ないほど、モデルの構造は単純になると考えられます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>型省略定理により、孤立していない型を省略する可算モデルがある。</li>
                    <li>素モデルは原子的モデル、飽和モデルは型をすべて実現するモデルで、条件の下で一意である。</li>
                    <li><InlineMath math="\aleph_0" /> 圏性は、すべての型空間が有限であることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
