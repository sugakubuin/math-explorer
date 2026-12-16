import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function Cosets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 2 では部分群を調べ、<InlineMath math="S_3" /> や <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群の位数がいつも群の位数の約数になっていることを観察しました。この現象を説明する鍵が剰余類です。本節では、部分群 <InlineMath math="H" /> を使って群 <InlineMath math="G" /> を互いに交わらない部分集合に分割する方法を学びます。整数論で <InlineMath math="\mathbb{Z}" /> を <InlineMath math="n" /> で割った余りで分類したことの、一般の群への拡張にあたります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">左剰余類と右剰余類</h2>

            <p>
                整数を <InlineMath math="3" /> で割った余りで分類すると、余りが <InlineMath math="1" /> の整数全体は <InlineMath math="1 + 3\mathbb{Z} = \{\ldots, -2, 1, 4, 7, \ldots\}" /> と書けます。これは部分群 <InlineMath math="3\mathbb{Z}" /> を <InlineMath math="1" /> だけ平行移動した集合です。一般の群でも、部分群を一つの元で「ずらした」集合を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (剰余類)">
                <p><InlineMath math="H" /> を群 <InlineMath math="G" /> の部分群とし、<InlineMath math="a \in G" /> とする。</p>
                <BlockMath math="aH = \{ah \mid h \in H\}, \qquad Ha = \{ha \mid h \in H\}" />
                <p className="mt-2">をそれぞれ <InlineMath math="H" /> による <InlineMath math="a" /> の<b>左剰余類（left coset）</b>、<b>右剰余類（right coset）</b>という。加法的記法では <InlineMath math="a + H = \{a + h \mid h \in H\}" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.1-1 (<InlineMath math="\mathbb{Z}" /> の <InlineMath math="3\mathbb{Z}" /> による剰余類)</span>}>
                <p><InlineMath math="G = \mathbb{Z}" />、<InlineMath math="H = 3\mathbb{Z}" /> とする。剰余類は</p>
                <BlockMath math="\begin{aligned} 0 + 3\mathbb{Z} &= \{\ldots, -3, 0, 3, \ldots\}, \\ 1 + 3\mathbb{Z} &= \{\ldots, -2, 1, 4, \ldots\}, \\ 2 + 3\mathbb{Z} &= \{\ldots, -1, 2, 5, \ldots\} \end{aligned}" />
                <p className="mt-2">の 3 個であり、整数論の剰余類 <InlineMath math="\overline{0}, \overline{1}, \overline{2}" /> にほかならない。たとえば <InlineMath math="4 + 3\mathbb{Z} = 1 + 3\mathbb{Z}" /> のように、異なる元が同じ剰余類を与えることがある。<InlineMath math="\mathbb{Z}" /> はアーベル群なので、左剰余類と右剰余類は一致する。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.1-2 (<InlineMath math="S_3" /> の左右の剰余類)</span>}>
                <p><InlineMath math="G = S_3" />、<InlineMath math="H = \langle (1\,2) \rangle = \{e, (1\,2)\}" /> とする。Example 1.2-8 (2) と Example 1.4-2 の計算（<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" />、<InlineMath math="(1\,3\,2)(1\,2) = (2\,3)" />）から、左剰余類は</p>
                <BlockMath math="\begin{aligned} H &= \{e, (1\,2)\}, \\ (1\,3)H &= \{(1\,3), (1\,2\,3)\}, \\ (2\,3)H &= \{(2\,3), (1\,3\,2)\} \end{aligned}" />
                <p className="mt-2">の 3 個である。一方、<InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" />、<InlineMath math="(1\,2)(2\,3) = (1\,2\,3)" /> から、右剰余類は</p>
                <BlockMath math="\begin{aligned} H &= \{e, (1\,2)\}, \\ H(1\,3) &= \{(1\,3), (1\,3\,2)\}, \\ H(2\,3) &= \{(2\,3), (1\,2\,3)\} \end{aligned}" />
                <p className="mt-2">の 3 個である。<InlineMath math="(1\,3)H \neq H(1\,3)" /> であり、非可換群では左剰余類と右剰余類が一致するとは限らない。</p>

            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>剰余類。<InlineMath math="S_3" /> を <InlineMath math="H = \langle (1\,2) \rangle" /> の左剰余類と右剰余類に分けた様子。<InlineMath math="(1\,3)H" /> と <InlineMath math="H(1\,3)" /> は異なる集合である。</>}>
                <Fig3_1_1 />
            </Figure>

            <p>
                どちらの例でも、剰余類は <InlineMath math="G" /> を重なりなく覆っています。このことを一般に示すには、剰余類を同値関係の同値類として捉えるのが近道です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値関係としての剰余類</h2>

            <p>
                同値関係があると集合は同値類に分割されます。剰余類を与える同値関係は次のものです。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (剰余類を定める同値関係)">
                <p><InlineMath math="H \leq G" /> とする。<InlineMath math="a, b \in G" /> について</p>
                <BlockMath math="a \sim b \iff a^{-1}b \in H" />
                <p className="mt-2">と定めると、<InlineMath math="\sim" /> は <InlineMath math="G" /> 上の同値関係であり、<InlineMath math="a" /> の同値類は左剰余類 <InlineMath math="aH" /> に一致する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律：<InlineMath math="a^{-1}a = e \in H" /> より <InlineMath math="a \sim a" /> である。</p>
                <p className="mt-2">対称律：<InlineMath math="a^{-1}b \in H" /> なら、<InlineMath math="H" /> は逆元で閉じるので <InlineMath math="(a^{-1}b)^{-1} = b^{-1}a \in H" />、すなわち <InlineMath math="b \sim a" /> である。</p>
                <p className="mt-2">推移律：<InlineMath math="a^{-1}b \in H" />、<InlineMath math="b^{-1}c \in H" /> なら、<InlineMath math="H" /> は積で閉じるので <InlineMath math="a^{-1}c = (a^{-1}b)(b^{-1}c) \in H" />、すなわち <InlineMath math="a \sim c" /> である。</p>
                <p className="mt-2"><InlineMath math="a" /> の同値類は <InlineMath math="\{b \mid a^{-1}b \in H\}" /> である。<InlineMath math="a^{-1}b = h \in H" /> は <InlineMath math="b = ah" /> と同値なので、この集合は <InlineMath math="aH" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                同値類の一般論から、ただちに次の系が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (剰余類による分割)">
                <p><InlineMath math="H \leq G" /> とする。左剰余類全体は <InlineMath math="G" /> の分割をなす。すなわち、各元はちょうど一つの左剰余類に属し、二つの左剰余類は一致するか交わらないかのどちらかである。さらに、<InlineMath math="a, b \in G" /> について</p>
                <BlockMath math="aH = bH \iff a^{-1}b \in H \iff b \in aH" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同値関係の同値類全体は集合の分割をなし、二つの同値類が一致するのは代表元が同値であるときに限る（素朴集合論）。Proposition 3.1-1 の同値関係に適用すると、左剰余類全体は <InlineMath math="G" /> の分割をなし、<InlineMath math="aH = bH \Leftrightarrow a \sim b \Leftrightarrow a^{-1}b \in H" /> である。また <InlineMath math="a^{-1}b = h \in H" /> は <InlineMath math="b = ah \in aH" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                剰余類による分割を、幾何的に見える例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-3 (<InlineMath math="\mathbb{C}^{\times}" /> の単位円による剰余類)</span>}>
                <p>単位円 <InlineMath math="S^1 = \{z \in \mathbb{C} \mid |z| = 1\}" /> は <InlineMath math="\mathbb{C}^{\times}" /> の部分群である。<InlineMath math="|zw| = |z||w|" />、<InlineMath math="|1/z| = 1/|z|" /> なので、<InlineMath math="S^1" /> は積と逆元で閉じている。<InlineMath math="z \in \mathbb{C}^{\times}" /> の剰余類 <InlineMath math="zS^1" /> を求める。<InlineMath math="w \in S^1" /> なら <InlineMath math="|zw| = |z|" /> である。逆に <InlineMath math="|u| = |z|" /> なら <InlineMath math="w = u/z" /> は <InlineMath math="|w| = 1" /> をみたし <InlineMath math="u = zw" /> である。よって</p>
                <BlockMath math="zS^1 = \{u \in \mathbb{C}^{\times} \mid |u| = |z|\}" />
                <p className="mt-2">であり、これは原点を中心とする半径 <InlineMath math="|z|" /> の円である。<InlineMath math="\mathbb{C}^{\times}" /> は、半径の異なる同心円たちに分割される。</p>

            </ContentBox>

            <p>
                剰余類全体の集合には、名前と記号があります。
            </p>

            <ContentBox type="remark" title="剰余類全体の集合">
                <p>左剰余類全体の集合を <InlineMath math="G/H" />、右剰余類全体の集合を <InlineMath math="H \backslash G" /> と書きます。これらは同値関係による商集合（素朴集合論）です。たとえば <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> は、<InlineMath math="\mathbb{Z}" /> の <InlineMath math="3\mathbb{Z}" /> による剰余類全体の集合という意味の記号だったわけです。この段階の <InlineMath math="G/H" /> は単なる集合ですが、<InlineMath math="H" /> がよい性質をもつときには <InlineMath math="G/H" /> に群の構造が入ります。それが §4.2 の商群です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余類の大きさと個数</h2>

            <p>
                分割の各ピースである剰余類は、どれも同じ大きさをもちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (剰余類の大きさ)">
                <p><InlineMath math="H \leq G" />、<InlineMath math="a \in G" /> とする。写像 <InlineMath math="H \to aH" />、<InlineMath math="h \mapsto ah" /> と <InlineMath math="H \to Ha" />、<InlineMath math="h \mapsto ha" /> はいずれも全単射である。とくに <InlineMath math="H" /> が有限なら <InlineMath math="|aH| = |Ha| = |H|" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h \mapsto ah" /> が全射であることは <InlineMath math="aH" /> の定義から従う。<InlineMath math="ah = ah'" /> なら、左簡約法則（Proposition 1.4-4）より <InlineMath math="h = h'" /> なので単射である。<InlineMath math="h \mapsto ha" /> についても、右簡約法則で同様に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                左剰余類と右剰余類は一般に異なりますが、その個数は等しくなります。ただし、対応のつけ方には注意が必要です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-3 (左右の剰余類の個数)">
                <p><InlineMath math="H \leq G" /> とする。左剰余類 <InlineMath math="aH" /> に右剰余類 <InlineMath math="Ha^{-1}" /> を対応させる写像は well-defined であり、左剰余類全体から右剰余類全体への全単射である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず右剰余類について、<InlineMath math="x, y \in G" /> に対し <InlineMath math="Hx = Hy \Leftrightarrow xy^{-1} \in H" /> を示す。<InlineMath math="Hx = Hy" /> なら <InlineMath math="x = ex \in Hy" /> なので <InlineMath math="x = hy" />（<InlineMath math="h \in H" />）と書け、<InlineMath math="xy^{-1} = h \in H" /> である。逆に <InlineMath math="xy^{-1} = h \in H" /> なら <InlineMath math="x = hy" /> であり、<InlineMath math="Hh = H" />（<InlineMath math="H" /> は積で閉じ、<InlineMath math="H = (Hh^{-1})h \subset Hh" />）より <InlineMath math="Hx = Hhy = Hy" /> である。</p>
                <p className="mt-2">これを <InlineMath math="x = a^{-1}" />、<InlineMath math="y = b^{-1}" /> に使うと <InlineMath math="Ha^{-1} = Hb^{-1} \Leftrightarrow a^{-1}b \in H" /> であり、Corollary 3.1-1 より右辺は <InlineMath math="aH = bH" /> と同値である。「<InlineMath math="\Leftarrow" />」は対応が well-defined であること、「<InlineMath math="\Rightarrow" />」は単射であることを意味する。任意の右剰余類 <InlineMath math="Hx" /> は <InlineMath math="x^{-1}H" /> の像なので全射でもある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                対応を <InlineMath math="aH \mapsto Ha" /> としなかった理由を、例で確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-4 (<InlineMath math="aH \mapsto Ha" /> は well-defined でない)</span>}>
                <p>Example 3.1-2 の <InlineMath math="S_3" />、<InlineMath math="H = \langle (1\,2) \rangle" /> で、<InlineMath math="(1\,3)H = (1\,2\,3)H = \{(1\,3), (1\,2\,3)\}" /> である。もし <InlineMath math="aH \mapsto Ha" /> と対応させると、同じ左剰余類に対して <InlineMath math="H(1\,3) = \{(1\,3), (1\,3\,2)\}" /> と <InlineMath math="H(1\,2\,3) = \{(1\,2\,3), (2\,3)\}" /> という異なる右剰余類が対応してしまう。ここで <InlineMath math="(1\,2)(1\,2\,3) = (2\,3)" />（Example 1.4-2）を使った。一方 Proposition 3.1-3 の対応では、<InlineMath math="(1\,3)H \mapsto H(1\,3)^{-1} = H(1\,3)" />、<InlineMath math="(1\,2\,3)H \mapsto H(1\,3\,2) = \{(1\,3\,2), (1\,3)\} = H(1\,3)" /> となり、矛盾は生じない。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「剰余類（Coset）」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「ラグランジュの定理」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="H \leq G" /> について、左剰余類 <InlineMath math="aH" /> と右剰余類 <InlineMath math="Ha" /> を定める。非可換群では <InlineMath math="aH \neq Ha" /> となることがある。</li>
                    <li><InlineMath math="a \sim b \Leftrightarrow a^{-1}b \in H" /> は同値関係で、その同値類が左剰余類である。左剰余類全体は <InlineMath math="G" /> の分割をなし、<InlineMath math="aH = bH \Leftrightarrow a^{-1}b \in H" /> である。</li>
                    <li>各剰余類は <InlineMath math="H" /> と同じ濃度をもち、<InlineMath math="aH \mapsto Ha^{-1}" /> により左右の剰余類は 1 対 1 に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
