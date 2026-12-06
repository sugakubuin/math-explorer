import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SimpleAndSemisimpleModules() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 11 章では PID 上の加群を巡回加群の直和に分解しました。この章では、可換とは限らない環の上で、加群がそれ以上分解できない「単純加群」の直和になる場合を調べます。この節では単純加群と半単純加群を定義し、シューアの補題と半単純加群の特徴づけを証明します。<InlineMath math="R" /> は環（可換とは限らない）、加群は左 <InlineMath math="R" />-加群とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単純加群とシューアの補題</h2>

            <p className="leading-relaxed">
                部分加群を自明なものしかもたない加群は、加群の「原子」の役割を果たします。
            </p>

            <ContentBox type="definition" title="Definition 12.1-1 (単純加群)">
                <p><InlineMath math="M \neq 0" /> である <InlineMath math="R" />-加群 <InlineMath math="M" /> の部分加群が <InlineMath math="0" /> と <InlineMath math="M" /> だけのとき、<InlineMath math="M" /> を<b>単純加群</b>（simple module）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.1-1 (単純加群の例)">
                <p>(1) 素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> の部分加群は部分群であり、ラグランジュの定理よりその位数は <InlineMath math="1" /> か <InlineMath math="p" /> である。よって <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> は単純 <InlineMath math="\mathbb{Z}" />-加群である。<InlineMath math="n" /> が合成数なら <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は真の部分群をもつので単純でない。</p>
                <p className="mt-2">(2) 体 <InlineMath math="k" /> について、列ベクトルの空間 <InlineMath math="k^n" /> は行列の積によって <InlineMath math="M_n(k)" />-加群になる。<InlineMath math="0" /> でない <InlineMath math="v" /> をとり、<InlineMath math="v_j \neq 0" /> とする。任意の <InlineMath math="w \in k^n" /> に対し、行列 <InlineMath math="X = v_j^{-1} w e_j^{\mathsf{T}}" />（第 <InlineMath math="j" /> 列が <InlineMath math="v_j^{-1}w" /> で他は <InlineMath math="0" />）は <InlineMath math="Xv = w" /> を満たす。よって <InlineMath math="v" /> を含む部分加群は <InlineMath math="k^n" /> 全体であり、<InlineMath math="k^n" /> は単純 <InlineMath math="M_n(k)" />-加群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単純加群の間の準同型は極めて限られています。これがシューアの補題で、表現論の出発点となる結果です。
            </p>

            <ContentBox type="lemma" title="Lemma 12.1-1 (シューアの補題)">
                <p>(1) 単純加群 <InlineMath math="M, N" /> の間の準同型 <InlineMath math="f : M \to N" /> は、<InlineMath math="0" /> か同型である。</p>
                <p className="mt-2">(2) 単純加群 <InlineMath math="M" /> の自己準同型全体 <InlineMath math="\mathrm{End}_R(M)" /> は、和と合成について斜体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\ker f" /> は <InlineMath math="M" /> の部分加群なので <InlineMath math="0" /> か <InlineMath math="M" /> であり、<InlineMath math="\mathrm{Im}\, f" /> は <InlineMath math="N" /> の部分加群なので <InlineMath math="0" /> か <InlineMath math="N" /> である（Proposition 10.2-1）。<InlineMath math="f \neq 0" /> なら <InlineMath math="\ker f \neq M" />、<InlineMath math="\mathrm{Im}\, f \neq 0" /> なので、<InlineMath math="\ker f = 0" />、<InlineMath math="\mathrm{Im}\, f = N" /> となり、<InlineMath math="f" /> は同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{End}_R(M)" /> は、和 <InlineMath math="(f + g)(m) = f(m) + g(m)" /> と合成を積として、恒等写像を単位元とする環である。<InlineMath math="M \neq 0" /> なので <InlineMath math="\mathrm{id} \neq 0" /> である。(1) より <InlineMath math="0" /> でない <InlineMath math="f" /> は全単射で、逆写像 <InlineMath math="f^{-1}" /> も準同型なので、<InlineMath math="f" /> は <InlineMath math="\mathrm{End}_R(M)" /> の単元である。よって斜体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 12.1-1 (2) の単純加群について、自己準同型環を具体的に求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 12.1-2 (<InlineMath math="k^n" /> の自己準同型)</span>}>
                <p><InlineMath math="\varphi : k^n \to k^n" /> を <InlineMath math="M_n(k)" />-加群の準同型とする。スカラー行列 <InlineMath math="\lambda I" /> との可換性から <InlineMath math="\varphi" /> は <InlineMath math="k" />-線形なので、ある行列 <InlineMath math="B" /> で <InlineMath math="\varphi(v) = Bv" /> と書け、すべての <InlineMath math="X" /> について <InlineMath math="BX = XB" /> である。行列単位 <InlineMath math="E_{ij}" />（<InlineMath math="(i, j)" /> 成分だけが <InlineMath math="1" />）について、<InlineMath math="BE_{ij}" /> と <InlineMath math="E_{ij}B" /> の <InlineMath math="(l, j)" /> 成分を比べると <InlineMath math="b_{li} = \delta_{li} b_{jj}" /> を得る。よって <InlineMath math="B" /> の非対角成分は <InlineMath math="0" /> で、対角成分はすべて等しく、<InlineMath math="B = \lambda I" /> である。したがって <InlineMath math="\mathrm{End}_{M_n(k)}(k^n) \cong k" /> であり、確かに斜体（この場合は体）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">半単純加群</h2>

            <p className="leading-relaxed">
                無限個の部分加群の直和も考えます。部分加群の族 <InlineMath math="(M_i)_{i \in I}" /> について、各元が有限個の <InlineMath math="m_i \in M_i" /> の和 <InlineMath math="\displaystyle \sum_i m_i" /> としてただ一通りに書けるとき、<InlineMath math="M" /> は <InlineMath math="M_i" /> の直和であるといい <InlineMath math="\displaystyle M = \bigoplus_{i \in I} M_i" /> と書きます。これは <InlineMath math="\displaystyle \sum_i M_i = M" /> かつ各 <InlineMath math="j" /> について <InlineMath math="\displaystyle M_j \cap \sum_{i \neq j} M_i = 0" /> となることと同値です。
            </p>

            <ContentBox type="definition" title="Definition 12.1-2 (半単純加群)">
                <p>単純部分加群の族の直和になっている加群を<b>半単純加群</b>（semisimple module）という。<InlineMath math="0" /> は空の族の直和として半単純とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 12.1-3 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/4\mathbb{Z}" />)</span>}>
                <p>(1) <InlineMath math="\mathbb{Z}/6\mathbb{Z} = \mathbb{Z}\bar{3} \oplus \mathbb{Z}\bar{2}" />（Example 10.3-1）で、各成分は位数 <InlineMath math="2" />、<InlineMath math="3" /> の群なので単純である。よって <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は半単純 <InlineMath math="\mathbb{Z}" />-加群である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> の部分加群は <InlineMath math="0, \{\bar{0}, \bar{2}\}, \mathbb{Z}/4\mathbb{Z}" /> の 3 個で、単純部分加群は <InlineMath math="\{\bar{0}, \bar{2}\}" /> だけである。<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は単純でないので、単純部分加群の直和なら 2 個以上の成分が必要だが、それらは互いに異なる単純部分加群でなければならない（同じなら共通部分が <InlineMath math="0" /> でない）。よって <InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> は半単純でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                半単純性は、次のように言い換えられます。特に (3) は、ベクトル空間で任意の部分空間が補空間をもつという性質の一般化です。
            </p>

            <ContentBox type="theorem" title="Theorem 12.1-1 (半単純加群の特徴づけ)">
                <p><InlineMath math="R" />-加群 <InlineMath math="M" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="M" /> は単純部分加群の和である。</p>
                <p className="mt-2">(2) <InlineMath math="M" /> は単純部分加群の直和である（半単純である）。</p>
                <p className="mt-2">(3) <InlineMath math="M" /> の任意の部分加群 <InlineMath math="N" /> は直和因子である。すなわち <InlineMath math="M = N \oplus L" /> となる部分加群 <InlineMath math="L" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>補題.</b> <InlineMath math="\displaystyle M = \sum_{i \in I} S_i" />（<InlineMath math="S_i" /> は単純部分加群）で <InlineMath math="N" /> が部分加群なら、ある <InlineMath math="J \subset I" /> で <InlineMath math="\displaystyle M = N \oplus \bigoplus_{j \in J} S_j" /> となる。</p>
                <p className="mt-2">補題の証明：<InlineMath math="\displaystyle N + \sum_{j \in J} S_j" /> が直和になる <InlineMath math="J \subset I" /> 全体を、包含関係で順序づける。<InlineMath math="J = \emptyset" /> を含むので空でない。直和であることは有限個の元についての条件なので、鎖の和集合も条件を満たす。ツォルンの補題（Theorem 3.3-1）より極大な <InlineMath math="J" /> があり、<InlineMath math="\displaystyle M' = N \oplus \bigoplus_{j \in J} S_j" /> とおく。各 <InlineMath math="i" /> について <InlineMath math="S_i \cap M'" /> は単純加群 <InlineMath math="S_i" /> の部分加群なので <InlineMath math="0" /> か <InlineMath math="S_i" /> である。<InlineMath math="0" /> なら <InlineMath math="J \cup \{i\}" /> も条件を満たし、極大性に反する。よって <InlineMath math="S_i \subset M'" /> がすべての <InlineMath math="i" /> で成り立ち、<InlineMath math="M' = M" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\Rightarrow" /> (2) は補題で <InlineMath math="N = 0" /> とすればよく、(1) <InlineMath math="\Rightarrow" /> (3) は補題の <InlineMath math="\displaystyle L = \bigoplus_{j \in J} S_j" /> をとればよい。(2) <InlineMath math="\Rightarrow" /> (1) は明らかである。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (1)：まず (3) が部分加群 <InlineMath math="P" /> に遺伝することを示す。<InlineMath math="Q \subset P" /> について <InlineMath math="M = Q \oplus L" /> とすると、<InlineMath math="p \in P" /> は <InlineMath math="p = q + l" /> と書けて <InlineMath math="l = p - q \in P" /> なので、<InlineMath math="P = Q \oplus (L \cap P)" /> である。</p>
                <p className="mt-2">次に、<InlineMath math="0" /> でない部分加群 <InlineMath math="P" /> は単純部分加群を含むことを示す。<InlineMath math="0 \neq x \in P" /> をとり、<InlineMath math="x" /> を含まない <InlineMath math="Rx" /> の部分加群全体にツォルンの補題を適用して極大元 <InlineMath math="U" /> をとる。遺伝性より <InlineMath math="Rx = U \oplus V" /> と書け、<InlineMath math="x \notin U" /> なので <InlineMath math="V \neq 0" /> である。<InlineMath math="V" /> が <InlineMath math="0" /> でない真の部分加群 <InlineMath math="V'" /> をもつとすると、遺伝性より <InlineMath math="V = V' \oplus V''" />（<InlineMath math="V'' \neq 0" />）となる。<InlineMath math="U \oplus V'" /> と <InlineMath math="U \oplus V''" /> は <InlineMath math="U" /> を真に含むので、極大性よりどちらも <InlineMath math="x" /> を含むが、直和 <InlineMath math="Rx = U \oplus V' \oplus V''" /> における成分を比べるとその共通部分は <InlineMath math="U" /> であり、<InlineMath math="x \in U" /> となって矛盾する。よって <InlineMath math="V \subset P" /> は単純である。</p>
                <p className="mt-2">最後に、単純部分加群すべての和を <InlineMath math="N" /> とし、<InlineMath math="M = N \oplus L" /> と書く。<InlineMath math="L \neq 0" /> なら <InlineMath math="L" /> は単純部分加群 <InlineMath math="S" /> を含むが、<InlineMath math="S \subset N" /> なので <InlineMath math="S \subset N \cap L = 0" /> となり矛盾する。よって <InlineMath math="M = N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                特徴づけ (3) とその遺伝性から、半単純性は部分加群と商加群に受け継がれます。
            </p>

            <ContentBox type="corollary" title="Corollary 12.1-1 (部分加群と商加群)">
                <p>半単純加群 <InlineMath math="M" /> の部分加群 <InlineMath math="N" /> と商加群 <InlineMath math="M/N" /> は半単純である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 12.1-1 の証明で見たように、性質 (3) は部分加群に遺伝するので、<InlineMath math="N" /> は半単純である。<InlineMath math="M = N \oplus L" /> とすると、射影 <InlineMath math="M \to M/N" /> を <InlineMath math="L" /> に制限したものは全射で核が <InlineMath math="L \cap N = 0" /> なので、<InlineMath math="M/N \cong L" /> である。<InlineMath math="L" /> は部分加群なので半単純であり、<InlineMath math="M/N" /> も半単純である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                特徴づけ (3) を使うと、半単純でないことも簡単に示せます。
            </p>

            <ContentBox type="example" title={<span>Example 12.1-4 (<InlineMath math="\mathbb{Z}" /> は半単純でない)</span>}>
                <p><InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Z}" /> の部分加群 <InlineMath math="2\mathbb{Z}" /> が直和因子なら、<InlineMath math="\mathbb{Z} = 2\mathbb{Z} \oplus L" />、<InlineMath math="L = a\mathbb{Z}" /> と書ける。<InlineMath math="L \neq 0" />（<InlineMath math="2\mathbb{Z} \neq \mathbb{Z}" /> なので）だから <InlineMath math="a \neq 0" /> で、<InlineMath math="2a \in 2\mathbb{Z} \cap L" /> は <InlineMath math="0" /> でない。これは直和に反するので、<InlineMath math="2\mathbb{Z}" /> は直和因子でなく、Theorem 12.1-1 より <InlineMath math="\mathbb{Z}" /> は半単純でない。実際 <InlineMath math="\mathbb{Z}" /> は単純部分加群を一つももたない（<InlineMath math="n\mathbb{Z} \supsetneq 2n\mathbb{Z} \neq 0" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                半単純性は、群の表現論で特に重要になります。
            </p>

            <ContentBox type="remark" title="マシュケの定理との関係">
                <p>有限群 <InlineMath math="G" /> の体 <InlineMath math="k" /> 上の表現は、群環 <InlineMath math="k[G]" /> 上の加群と同じものです。§12.5 で証明するマシュケの定理は、<InlineMath math="k" /> の標数が <InlineMath math="|G|" /> を割らなければすべての <InlineMath math="k[G]" />-加群が半単純であること、すなわち表現が既約表現の直和に分解すること（完全可約性）を主張します。このとき Theorem 12.1-1 (3) は「不変部分空間は不変な補空間をもつ」という形をとり、シューアの補題は既約表現の間の準同型を決定する基本的な道具になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§12.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="0" /> でなく、部分加群が <InlineMath math="0" /> と自分自身だけの加群を単純加群という。</li>
                    <li>シューアの補題：単純加群の間の準同型は <InlineMath math="0" /> か同型であり、単純加群の自己準同型環は斜体である。</li>
                    <li>単純加群の直和を半単純加群といい、単純加群の和であること、すべての部分加群が直和因子であることと同値である。</li>
                    <li>半単純加群の部分加群と商加群は半単純である。<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> や <InlineMath math="\mathbb{Z}" /> は半単純でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
