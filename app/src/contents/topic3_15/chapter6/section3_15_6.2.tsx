import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GodelNumbering() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">PA は数についての理論ですが、記号列に番号を振れば、論理式や証明についての主張も数の主張になります。この発想により、PA は自分自身について語れるようになります。本節では番号づけと、自己言及を実現する対角化補題を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">記号列の符号化</h2>
            <p className="leading-relaxed">有限の記号列を、一つの自然数に符号化します。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (ゲーデル数)">
                <p><InlineMath math="\mathcal{L}_{\mathrm{A}}" /> と論理の各記号に、相異なる正の整数を割り当てる。記号列 <InlineMath math="s_1 s_2 \cdots s_k" /> の記号の番号を <InlineMath math="a_1, \dots, a_k" /> とするとき、<InlineMath math="p_i" /> を <InlineMath math="i" /> 番目の素数として、次の数をこの列の<b>ゲーデル数（Gödel number）</b>という。</p>
                <BlockMath math="p_1^{a_1}\, p_2^{a_2} \cdots p_k^{a_k}" />
                <p>論理式 <InlineMath math="\varphi" /> のゲーデル数を <InlineMath math="\#\varphi" /> と書き、その数項 <InlineMath math="\overline{\#\varphi}" /> を <InlineMath math="\ulcorner \varphi \urcorner" /> と書く。形式的証明（論理式の列）は、各行のゲーデル数を指数とする同様の積で符号化する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (小さな符号化)">
                <p>記号に <InlineMath math="0 \mapsto 1" />、<InlineMath math="S \mapsto 2" />、<InlineMath math="= \mapsto 3" /> と割り当てると、記号列 <InlineMath math="0 = 0" /> のゲーデル数は <InlineMath math="2^1 \cdot 3^3 \cdot 5^1 = 270" /> である。素因数分解の一意性により、<InlineMath math="270" /> から元の記号列が復元できる。</p>
            </ContentBox>
            <p className="leading-relaxed">番号が付けば、「論理式である」「証明である」といった構文上の性質は、自然数の性質になります。</p>
            <p className="leading-relaxed">以下では、入力に対して有限の手順で値を出すアルゴリズムがある関数を<b>計算可能関数</b>、真偽を判定するアルゴリズムがある関係を<b>決定可能な関係</b>と呼びます（再帰的関数・再帰的関係ともいいます）。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (構文の決定可能性)">
                <p>次の関係は決定可能であり、関数は計算可能である。</p>
                <p>(1) 「<InlineMath math="n" /> は論理式のゲーデル数である」</p>
                <p>(2) 論理式 <InlineMath math="\theta" /> の番号と数 <InlineMath math="m" /> から、<InlineMath math="\theta[\overline{m}/x]" /> の番号を求める関数</p>
                <p>(3) 公理の番号の集合が決定可能な理論 <InlineMath math="T" /> について、「<InlineMath math="p" /> は番号 <InlineMath math="n" /> の論理式の <InlineMath math="T" /> における証明の番号である」</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n" /> を素因数分解して記号列を復元し、Definition 2.2-2 の規則で分解できるかを調べる。分解のたびに列は短くなるので、手順は必ず終了する。</p>
                <p>(2) 記号列を復元し、<InlineMath math="x" /> の自由出現を <InlineMath math="\overline{m}" /> の記号列に置き換えて、番号を計算する。</p>
                <p>(3) <InlineMath math="p" /> を復元して論理式の列を得る。各行が論理公理の形か、<InlineMath math="T" /> の公理か、前の2行からの MP であるかを順に調べ、最後の行の番号が <InlineMath math="n" /> かを確かめる。仮定により、各判定は有限の手順で終わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現可能性</h2>
            <p className="leading-relaxed">次に、これらの関係を PA の論理式で扱えるようにします。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (表現可能性)">
                <p>理論 <InlineMath math="T" /> が <InlineMath math="\mathrm{PA}" /> を含むとする。関係 <InlineMath math="R \subseteq \mathbb{N}^k" /> が論理式 <InlineMath math="\varphi" /> により <InlineMath math="T" /> で<b>表現される（represented）</b>とは、<InlineMath math="R(\vec{n})" /> が成り立てば <InlineMath math="T \vdash \varphi(\overline{\vec{n}})" />、成り立たなければ <InlineMath math="T \vdash \neg\varphi(\overline{\vec{n}})" /> となることである。関数 <InlineMath math="f" /> が <InlineMath math="\delta(x, y)" /> により表現されるとは、各 <InlineMath math="n" /> について次が成り立つことである。</p>
                <BlockMath math="\begin{aligned} T \vdash \forall y\, \bigl(& \delta(\overline{n}, y) \\ &\leftrightarrow y = \overline{f(n)}\bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (偶数の表現)">
                <p>関係「<InlineMath math="n" /> は偶数」は、<InlineMath math="\varphi(x) = \exists y \leq x\, (y + y = x)" /> で PA に表現される。<InlineMath math="n = 2m" /> なら <InlineMath math="y = \overline{m}" /> が証人になる。<InlineMath math="n" /> が奇数なら、Proposition 6.1-3 (1) で有限個の場合に分け、Proposition 6.1-2 で各場合が否定できる。</p>
            </ContentBox>
            <p className="leading-relaxed">一般の計算可能な関係が表現できることは、次の基本定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (表現定理)">
                <p>すべての計算可能関数と決定可能な関係は、PA で表現される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。完全な証明は計算理論の準備を要するので、ここでは省略する。計算可能関数は、定数・後者・射影から、合成・原始再帰・最小化を繰り返して得られる。基本の関数、合成、最小化は論理式の組み合わせで直接表現できる。原始再帰は「計算の途中の値の有限列が存在する」と述べる必要があり、中国剰余定理を使って有限列を2つの数に符号化する<b>ゲーデルのベータ関数</b>により、<InlineMath math="+" /> と <InlineMath math="\cdot" /> だけで書ける。得られた論理式が表現の条件を満たすことは、Proposition 6.1-2 と Proposition 6.1-3 を使って、構成の順に確かめる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">表現定理があれば、自分自身について語る文を作れます。</p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (対角化補題)">
                <p>自由変数が <InlineMath math="y" /> だけの任意の論理式 <InlineMath math="\varphi(y)" /> に対し、次を満たす文 <InlineMath math="\psi" /> が存在する。</p>
                <BlockMath math="\mathrm{PA} \vdash \psi \leftrightarrow \varphi(\ulcorner \psi \urcorner)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>関数 <InlineMath math="d" /> を、<InlineMath math="m" /> が自由変数 <InlineMath math="x" /> の論理式 <InlineMath math="\theta" /> の番号ならば <InlineMath math="d(m) = \#\theta[\overline{m}/x]" />、そうでなければ <InlineMath math="d(m) = 0" /> と定める。Proposition 6.2-1 により <InlineMath math="d" /> は計算可能なので、表現定理により論理式 <InlineMath math="\delta(x, y)" /> で表現される。</p>
                <p><InlineMath math="\theta(x)" /> を <InlineMath math="\exists y\, (\delta(x, y) \land \varphi(y))" /> とし、<InlineMath math="k = \#\theta" />、<InlineMath math="\psi = \theta(\overline{k})" /> とおく。このとき <InlineMath math="d(k) = \#\psi" /> である。表現の条件により、PA の中で <InlineMath math="\delta(\overline{k}, y)" /> は <InlineMath math="y = \ulcorner \psi \urcorner" /> と同値である。したがって <InlineMath math="\psi" />、すなわち <InlineMath math="\exists y\, (\delta(\overline{k}, y) \land \varphi(y))" /> は、PA の中で <InlineMath math="\varphi(\ulcorner \psi \urcorner)" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-3 (自己言及の文)">
                <p><InlineMath math="\varphi(y)" /> を「<InlineMath math="y" /> は偶数」を表す論理式とすると、<InlineMath math="\psi" /> は「私のゲーデル数は偶数である」と述べる文になる。<InlineMath math="\#\psi" /> が実際に偶数か奇数かで、<InlineMath math="\psi" /> は PA で証明されるか反証されるかが決まる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\psi" /> は自分の中に自分の番号を直接書いているわけではありません。「<InlineMath math="\theta" /> に自分の番号を代入したもの」という間接的な指定により、自己言及を実現しています。</p>

            <ContentBox type="remark" title="対角線論法の系譜">
                <p>対角化補題の構成は、カントールの対角線論法と同じ形をしています。表の行を論理式、列を入力とし、対角線上の「<InlineMath math="\theta" /> に <InlineMath math="\theta" /> の番号を代入する」操作を利用します。ラッセルのパラドックス、チューリングの停止問題の決定不能性、タルスキの定理も、すべてこの形の議論です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素因数分解を使って、論理式や証明を自然数に符号化できる。</li>
                    <li>構文に関する性質は決定可能である。</li>
                    <li>計算可能な関係と関数は、PA の論理式で表現できる（表現定理）。</li>
                    <li>対角化補題により、自分の性質を述べる文が作れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
