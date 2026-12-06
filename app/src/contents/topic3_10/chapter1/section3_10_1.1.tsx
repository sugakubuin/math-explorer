import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FieldExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                方程式 <InlineMath math="x^2 - 2 = 0" /> は <InlineMath math="\mathbb{Q}" /> の中に解をもちませんが、<InlineMath math="\sqrt{2}" /> を付け加えた体の中では解けます。体論は、このように「体を広げる」操作を系統的に調べる理論です。この節では体の拡大を定義し、大きい体を小さい体の上のベクトル空間とみなして、その次元（拡大次数）で拡大の大きさを測ります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体の拡大と生成される部分体</h2>

            <p className="leading-relaxed">
                体論では、一つの体だけでなく、体とそれを含む大きな体の組を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (体の拡大)">
                <p>体 <InlineMath math="K" /> が体 <InlineMath math="F" /> を部分体として含むとき、組 <InlineMath math="K/F" /> を<b>体の拡大（field extension）</b>といい、<InlineMath math="K" /> を <InlineMath math="F" /> の<b>拡大体（extension field）</b>という。<InlineMath math="F \subset E \subset K" /> となる体 <InlineMath math="E" /> を、<InlineMath math="K/F" /> の<b>中間体（intermediate field）</b>という。</p>
                <p className="mt-2">記号 <InlineMath math="K/F" /> は商環や商群を表すものではない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (体の拡大の例)">
                <p>(1) <InlineMath math="\mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}" /> より、<InlineMath math="\mathbb{R}/\mathbb{Q}" />、<InlineMath math="\mathbb{C}/\mathbb{R}" />、<InlineMath math="\mathbb{C}/\mathbb{Q}" /> は体の拡大であり、<InlineMath math="\mathbb{R}" /> は <InlineMath math="\mathbb{C}/\mathbb{Q}" /> の中間体である。</p>
                <p className="mt-2">(2) <InlineMath math="E = \{a + b\sqrt{2} \mid a, b \in \mathbb{Q}\}" /> は <InlineMath math="\mathbb{R}" /> の部分体である。和と積で閉じていることは</p>
                <BlockMath math="(a + b\sqrt{2})(c + d\sqrt{2}) = (ac + 2bd) + (ad + bc)\sqrt{2}" />
                <p>からわかる。逆元については、<InlineMath math="(a, b) \neq (0, 0)" /> なら <InlineMath math="\sqrt{2}" /> が無理数なので <InlineMath math="a^2 - 2b^2 \neq 0" /> であり、</p>
                <BlockMath math="(a + b\sqrt{2})^{-1} = \frac{a - b\sqrt{2}}{a^2 - 2b^2} \in E" />
                <p>となる。よって <InlineMath math="E/\mathbb{Q}" /> は体の拡大である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                (2) の体 <InlineMath math="E" /> は、<InlineMath math="\mathbb{Q}" /> と <InlineMath math="\sqrt{2}" /> を含む最小の体です。このように、いくつかの元を付け加えてできる体に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (生成される部分体と単拡大)">
                <p><InlineMath math="K/F" /> を体の拡大とし、<InlineMath math="\alpha_1, \ldots, \alpha_n \in K" /> とする。<InlineMath math="F" /> と <InlineMath math="\alpha_1, \ldots, \alpha_n" /> を含む <InlineMath math="K" /> の部分体すべての共通部分を <InlineMath math="F(\alpha_1, \ldots, \alpha_n)" /> と書き、<InlineMath math="F" /> に <InlineMath math="\alpha_1, \ldots, \alpha_n" /> を<b>添加（adjoin）</b>した体という。同様に、<InlineMath math="F" /> と <InlineMath math="\alpha_i" /> を含む最小の部分環を <InlineMath math="F[\alpha_1, \ldots, \alpha_n]" /> と書く。</p>
                <p className="mt-2">1 個の元で <InlineMath math="K = F(\alpha)" /> と書ける拡大を<b>単拡大（simple extension）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (添加した体と環)">
                <p>(1) <InlineMath math="\mathbb{Q}[i] = \{a + bi \mid a, b \in \mathbb{Q}\}" /> である。<InlineMath math="i^2 = -1" /> より、<InlineMath math="i" /> の多項式はこの形に書けるからである。この環は <InlineMath math="(a + bi)^{-1} = (a - bi)/(a^2 + b^2)" /> により体なので、<InlineMath math="\mathbb{Q}(i) = \mathbb{Q}[i]" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の元は、<InlineMath math="a + b\sqrt{2} + c\sqrt{3} + d\sqrt{6}" />（<InlineMath math="a, b, c, d \in \mathbb{Q}" />）の形の元の比として書ける。この形の元が実は体をなすことは Example 1.1-4 で確かめる。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Q}[\pi]" /> は <InlineMath math="\pi" /> の有理数係数多項式の値全体である。<InlineMath math="\pi" /> が超越数（§1.2）であることを使うと <InlineMath math="1/\pi \notin \mathbb{Q}[\pi]" /> がわかるので、<InlineMath math="\mathbb{Q}[\pi] \subsetneq \mathbb{Q}(\pi)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                体の拡大を考える上で、最も基本的な観察は次のものです。
            </p>

            <ContentBox type="remark" title="体の拡大とベクトル空間">
                <p><InlineMath math="K/F" /> が体の拡大なら、<InlineMath math="K" /> の加法と、<InlineMath math="F" /> の元を <InlineMath math="K" /> の元に掛ける操作によって、<InlineMath math="K" /> は <InlineMath math="F" /> 上のベクトル空間になります。ベクトル空間の公理は、体 <InlineMath math="K" /> の結合法則や分配法則からただちに従います。この見方により、基底・次元・一次独立といった線形代数の道具を、体の拡大の研究にそのまま使えます。体論の多くの議論は「体の問題を線形代数の問題に翻訳する」という形をとります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡大次数と連鎖律</h2>

            <p className="leading-relaxed">
                <InlineMath math="K" /> を <InlineMath math="F" /> 上のベクトル空間とみなすと、その次元が拡大の大きさを表す量になります。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (拡大次数)">
                <p>体の拡大 <InlineMath math="K/F" /> について、<InlineMath math="K" /> の <InlineMath math="F" /> 上のベクトル空間としての次元を<b>拡大次数（degree）</b>といい、</p>
                <BlockMath math="[K : F] = \dim_F K" />
                <p>と書く。<InlineMath math="[K : F] < \infty" /> のとき <InlineMath math="K/F" /> を<b>有限次拡大（finite extension）</b>、そうでないとき<b>無限次拡大（infinite extension）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (拡大次数の計算)">
                <p>(1) <InlineMath math="\mathbb{C}" /> の元は <InlineMath math="a + bi" />（<InlineMath math="a, b \in \mathbb{R}" />）と一意に書けるので、<InlineMath math="\{1, i\}" /> は <InlineMath math="\mathbb{C}" /> の <InlineMath math="\mathbb{R}" /> 上の基底であり、<InlineMath math="[\mathbb{C} : \mathbb{R}] = 2" /> である。</p>
                <p className="mt-2">(2) Example 1.1-1 の <InlineMath math="\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2}\}" /> で、<InlineMath math="a + b\sqrt{2} = 0" />（<InlineMath math="a, b \in \mathbb{Q}" />）なら、<InlineMath math="b \neq 0" /> のとき <InlineMath math="\sqrt{2} = -a/b \in \mathbb{Q}" /> となって矛盾するので <InlineMath math="b = 0" />、したがって <InlineMath math="a = 0" /> である。よって <InlineMath math="\{1, \sqrt{2}\}" /> は基底で、<InlineMath math="[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="[\mathbb{R} : \mathbb{Q}] = n < \infty" /> と仮定すると、<InlineMath math="\mathbb{R}" /> は <InlineMath math="\mathbb{Q}^n" /> と全単射で対応し、可算集合になる。<InlineMath math="\mathbb{R}" /> は非可算なので矛盾し、<InlineMath math="[\mathbb{R} : \mathbb{Q}] = \infty" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                体を 2 段階に広げたとき、全体の次数は各段の次数の積になります。これが拡大次数に関する最も基本的な定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 (連鎖律)">
                <p>体の塔 <InlineMath math="F \subset K \subset L" /> について、</p>
                <BlockMath math="[L : F] = [L : K]\,[K : F]" />
                <p>が成り立つ。ここで、右辺の一方が <InlineMath math="\infty" /> なら左辺も <InlineMath math="\infty" /> と解釈する。この公式を<b>連鎖律（tower law）</b>または乗法公式という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="[K : F] = m" />、<InlineMath math="[L : K] = n" /> がともに有限の場合を示す。<InlineMath math="e_1, \ldots, e_m" /> を <InlineMath math="K" /> の <InlineMath math="F" /> 上の基底、<InlineMath math="f_1, \ldots, f_n" /> を <InlineMath math="L" /> の <InlineMath math="K" /> 上の基底とし、<InlineMath math="mn" /> 個の元 <InlineMath math="e_i f_j" /> が <InlineMath math="L" /> の <InlineMath math="F" /> 上の基底であることを示す。</p>
                <p className="mt-2">（生成すること）<InlineMath math="x \in L" /> は <InlineMath math="\displaystyle x = \sum_j c_j f_j" />（<InlineMath math="c_j \in K" />）と書け、各 <InlineMath math="c_j" /> は <InlineMath math="\displaystyle c_j = \sum_i a_{ij} e_i" />（<InlineMath math="a_{ij} \in F" />）と書ける。よって</p>
                <BlockMath math="x = \sum_{i, j} a_{ij}\, e_i f_j" />
                <p>である。</p>
                <p className="mt-2">（一次独立であること）<InlineMath math="\displaystyle \sum_{i, j} a_{ij} e_i f_j = 0" />（<InlineMath math="a_{ij} \in F" />）とする。これを <InlineMath math="\displaystyle \sum_j \bigl(\sum_i a_{ij} e_i\bigr) f_j = 0" /> と書き直すと、括弧内は <InlineMath math="K" /> の元で、<InlineMath math="f_j" /> は <InlineMath math="K" /> 上一次独立なので、各 <InlineMath math="j" /> で <InlineMath math="\displaystyle \sum_i a_{ij} e_i = 0" /> である。<InlineMath math="e_i" /> は <InlineMath math="F" /> 上一次独立なので、すべての <InlineMath math="a_{ij}" /> が <InlineMath math="0" /> である。</p>
                <p className="mt-2">次に無限の場合を考える。<InlineMath math="[L : K] = \infty" /> なら、<InlineMath math="L" /> には <InlineMath math="K" /> 上一次独立な元が何個でもあり、それらは <InlineMath math="F" /> 上でも一次独立なので <InlineMath math="[L : F] = \infty" /> である。<InlineMath math="[K : F] = \infty" /> なら、<InlineMath math="K" /> の <InlineMath math="F" /> 上一次独立な元は <InlineMath math="L" /> の元としても一次独立なので、やはり <InlineMath math="[L : F] = \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                連鎖律を使うと、2 つの平方根を添加した体の次数が計算できます。そのためには、2 段目の拡大が本当に次数 2 であること、つまり <InlineMath math="\sqrt{3}" /> が <InlineMath math="\mathbb{Q}(\sqrt{2})" /> に入らないことを確かめる必要があります。
            </p>

            <ContentBox type="example" title={<span>Example 1.1-4 (<InlineMath math="[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] = 4" />)</span>}>
                <p><InlineMath math="E = \mathbb{Q}(\sqrt{2})" /> とする。<InlineMath math="\sqrt{3} = a + b\sqrt{2}" />（<InlineMath math="a, b \in \mathbb{Q}" />）と仮定し、両辺を 2 乗すると</p>
                <BlockMath math="3 = (a^2 + 2b^2) + 2ab\sqrt{2}" />
                <p>となる。<InlineMath math="\{1, \sqrt{2}\}" /> の一次独立性から <InlineMath math="ab = 0" /> かつ <InlineMath math="a^2 + 2b^2 = 3" /> である。<InlineMath math="b = 0" /> なら <InlineMath math="a^2 = 3" />、<InlineMath math="a = 0" /> なら <InlineMath math="b^2 = 3/2" /> となり、どちらも有理数の解をもたない。よって <InlineMath math="\sqrt{3} \notin E" /> である。</p>
                <p className="mt-2">すると <InlineMath math="E(\sqrt{3}) = \{u + v\sqrt{3} \mid u, v \in E\}" /> であり（Example 1.1-1 と同じ計算で体になる）、<InlineMath math="\{1, \sqrt{3}\}" /> は <InlineMath math="E" /> 上一次独立なので <InlineMath math="[E(\sqrt{3}) : E] = 2" /> である。連鎖律より</p>
                <BlockMath math="\begin{aligned} [\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}] &= [E(\sqrt{3}) : E]\,[E : \mathbb{Q}] \\ &= 2 \cdot 2 = 4 \end{aligned}" />
                <p>である。証明のとおり、基底は <InlineMath math="\{1, \sqrt{2}\}" /> と <InlineMath math="\{1, \sqrt{3}\}" /> の積 <InlineMath math="\{1, \sqrt{2}, \sqrt{3}, \sqrt{6}\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                連鎖律から、中間体の次数に強い制約がつきます。群論のラグランジュの定理とよく似た主張です。
            </p>

            <ContentBox type="corollary" title="Corollary 1.1-1 (中間体の次数)">
                <p><InlineMath math="K/F" /> を有限次拡大とし、<InlineMath math="E" /> をその中間体とする。</p>
                <p className="mt-2">(1) <InlineMath math="[E : F]" /> と <InlineMath math="[K : E]" /> は <InlineMath math="[K : F]" /> を割り切る。</p>
                <p className="mt-2">(2) <InlineMath math="[E : F] = [K : F]" /> なら <InlineMath math="E = K" /> であり、<InlineMath math="[E : F] = 1" /> なら <InlineMath math="E = F" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="[K : F]" /> が素数なら、中間体は <InlineMath math="F" /> と <InlineMath math="K" /> に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 連鎖律 <InlineMath math="[K : F] = [K : E][E : F]" /> から従う。</p>
                <p className="mt-2">(2) <InlineMath math="[E : F] = 1" /> なら、<InlineMath math="E" /> は 1 次元の <InlineMath math="F" />-ベクトル空間で <InlineMath math="1" /> を含むので <InlineMath math="E = F \cdot 1 = F" /> である。<InlineMath math="[E : F] = [K : F]" /> なら連鎖律より <InlineMath math="[K : E] = 1" /> で、同じ理由で <InlineMath math="K = E" /> である。</p>
                <p className="mt-2">(3) (1) より <InlineMath math="[E : F]" /> は素数 <InlineMath math="[K : F]" /> の約数なので、<InlineMath math="1" /> か <InlineMath math="[K : F]" /> であり、(2) より <InlineMath math="E = F" /> または <InlineMath math="E = K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                次数 2 の拡大では、基礎体に入らない元を 1 つ添加するだけで全体が得られます。
            </p>

            <ContentBox type="example" title={<span>Example 1.1-5 (<InlineMath math="\mathbb{C}/\mathbb{R}" /> の生成元)</span>}>
                <p><InlineMath math="z \in \mathbb{C} \setminus \mathbb{R}" /> とすると、<InlineMath math="\mathbb{R}(z)" /> は <InlineMath math="\mathbb{C}/\mathbb{R}" /> の中間体で <InlineMath math="\mathbb{R}(z) \neq \mathbb{R}" /> である。<InlineMath math="[\mathbb{C} : \mathbb{R}] = 2" /> は素数なので、Corollary 1.1-1 (3) より <InlineMath math="\mathbb{R}(z) = \mathbb{C}" /> である。たとえば <InlineMath math="\mathbb{R}(1 + 2i) = \mathbb{C}" /> は、<InlineMath math="i = ((1 + 2i) - 1)/2" /> から直接も確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体 <InlineMath math="K" /> が <InlineMath math="F" /> を含むとき <InlineMath math="K/F" /> を体の拡大といい、<InlineMath math="F(\alpha_1, \ldots, \alpha_n)" /> は元を添加してできる最小の体である。</li>
                    <li><InlineMath math="K" /> は <InlineMath math="F" /> 上のベクトル空間であり、その次元が拡大次数 <InlineMath math="[K : F]" /> である。</li>
                    <li>連鎖律 <InlineMath math="[L : F] = [L : K][K : F]" /> が成り立ち、基底は各段の基底の積で与えられる。</li>
                    <li>中間体の次数は全体の次数を割り切り、次数が素数の拡大には自明でない中間体がない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
