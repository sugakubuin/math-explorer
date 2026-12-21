import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function DecisionProblemsAndReductions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§4.3 で、1 つの具体的な問題（<InlineMath math="A_{\mathrm{TM}}" />）が、アルゴリズムでは解けないことを示しました。では、ほかの問題はどうでしょうか。問題ごとに対角線論法をやり直すのは大変です。そこで、すでに解けないとわかっている問題を、別の問題に「変換」できることを示す、帰着という方法を使います。「もし、この問題が解けたら、あの問題も解けてしまう」という形で、解けないことを証明するのです。</p>

            <p className="leading-relaxed">この節では、まず、正規言語と文脈自由言語については、所属問題と空性問題が決定可能であることを確かめ、対比の基準にします。次に、写像帰着を定義して、停止性問題、空性問題、等価性問題が決定不能であることを、帰着によって示します。最後に、機械の受理する言語に関する「自明でない性質」は、すべて決定不能であることを主張する、ライスの定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規言語と文脈自由言語の決定問題</h2>

            <p className="leading-relaxed">正規言語の決定問題は、Theorem 2.4-3 で、すべて決定可能であることを見ました。文脈自由文法でも、所属と空性は、決定可能です。ただし、いくつかの問題は、文脈自由言語になると、決定可能でなくなります（この節の Remark で述べます）。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (文脈自由文法の所属問題と空性問題)">
                <p>文脈自由文法 <InlineMath math="G" /> と語 <InlineMath math="w" /> が与えられたとき、次を判定するアルゴリズムが存在する。</p>
                <p>(1) <InlineMath math="w \in L(G)" /> か。</p>
                <p>(2) <InlineMath math="L(G) = \varnothing" /> か。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 3.2-1 により、<InlineMath math="G" /> をチョムスキー標準形に直す。<InlineMath math="w = \varepsilon" /> なら、規則 <InlineMath math="S \to \varepsilon" /> の有無を見ればよい。<InlineMath math="|w| = n \ge 1" /> なら、Proposition 3.2-1 により、<InlineMath math="w" /> の導出は、ちょうど <InlineMath math="2n - 1" /> ステップである。<InlineMath math="2n - 1" /> ステップの導出は、有限個しかないので、そのすべてを調べて、<InlineMath math="w" /> に至るものがあるかを確かめればよい。</p>
                <p className="mt-2">(2) 語を生成できる非終端記号を、不動点で求める。<InlineMath math="N_0" /> を、右辺が終端記号だけの語（空語を含む）である規則 <InlineMath math="A \to u" /> の左辺 <InlineMath math="A" /> の集合とし、<InlineMath math="N_{i+1}" /> を、<InlineMath math="N_i" /> に、右辺の非終端記号がすべて <InlineMath math="N_i" /> に属する規則の左辺を加えた集合とする。<InlineMath math="N_0 \subseteq N_1 \subseteq \cdots" /> は、<InlineMath math="V" /> の部分集合の増加列なので、有限回で止まり、極限を <InlineMath math="N" /> とする。構文木の高さに関する帰納法で、<InlineMath math="A \in N" /> と、<InlineMath math="A" /> から語が導出できることが同値であることがわかる。したがって <InlineMath math="L(G) \neq \varnothing" /> は <InlineMath math="S \in N" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">空性の判定の手順を、具体的な文法で実行します。</p>

            <ContentBox type="example" title="Example 4.4-1 (空性の判定)">
                <p>文法 <InlineMath math="S \to AB,\ A \to aA,\ B \to b" /> では、<InlineMath math="N_0 = \{B\}" />（<InlineMath math="B \to b" />）である。<InlineMath math="A \to aA" /> の右辺の <InlineMath math="A" /> は <InlineMath math="N_0" /> に属さず、<InlineMath math="S \to AB" /> の右辺の <InlineMath math="A" /> も属さないので、<InlineMath math="N_1 = N_0" /> で止まる。<InlineMath math="S \notin N" /> なので、<InlineMath math="L(G) = \varnothing" /> である。<InlineMath math="A" /> は、いつまでも <InlineMath math="A" /> を作り続けるので、語に至らない。規則に <InlineMath math="A \to a" /> を加えると、<InlineMath math="N_1 = \{A, B\}" />、<InlineMath math="N_2 = \{S, A, B\}" /> となり、<InlineMath math="L(G) \neq \varnothing" /> と判定される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像帰着</h2>

            <p className="leading-relaxed">問題 <InlineMath math="A" /> の答えを、問題 <InlineMath math="B" /> の答えに「翻訳」する、計算可能な変換があれば、<InlineMath math="B" /> が解けるとき <InlineMath math="A" /> も解けます。この変換を、帰着といいます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (写像帰着)">
                <p>言語 <InlineMath math="A \subseteq \Sigma^*" /> と <InlineMath math="B \subseteq \Gamma^*" /> に対し、すべての入力に対して停止して、結果を出力するチューリング機械で計算できる関数 <InlineMath math="f : \Sigma^* \to \Gamma^*" />（<b>計算可能関数</b>）が存在して、すべての <InlineMath math="w \in \Sigma^*" /> に対し</p>
                <BlockMath math="w \in A \iff f(w) \in B" />
                <p>となるとき、<InlineMath math="A" /> は <InlineMath math="B" /> に<b>写像帰着可能（mapping reducible）</b>であるといい、<InlineMath math="A \le_m B" /> と書く。<InlineMath math="f" /> を<b>帰着</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (受理問題から停止性問題への帰着)">
                <p>停止性問題の言語を <InlineMath math="\mathrm{HALT} = \{\langle M, w \rangle \mid M \text{ は } w \text{ で停止する}\}" /> とする。<InlineMath math="A_{\mathrm{TM}} \le_m \mathrm{HALT}" /> を示す。<InlineMath math="M" /> の拒否状態への遷移を、すべて、無限ループへの遷移に取り換えた機械を <InlineMath math="M'" /> とし、<InlineMath math="f(\langle M, w \rangle) = \langle M', w \rangle" /> と定める（符号が不正な入力は、<InlineMath math="\mathrm{HALT}" /> に属さない固定の語に写す）。<InlineMath math="M'" /> は、<InlineMath math="M" /> が受理するときだけ停止し、そのとき受理するので、<InlineMath math="\langle M, w \rangle \in A_{\mathrm{TM}}" /> と <InlineMath math="\langle M', w \rangle \in \mathrm{HALT}" /> が同値になる。</p>
            </ContentBox>

            <p className="leading-relaxed">帰着があると、「解けない」「認識できない」という性質を、<InlineMath math="A" /> から <InlineMath math="B" /> へ伝えられます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (帰着と決定可能性)">
                <p><InlineMath math="A \le_m B" /> とする。</p>
                <p>(1) <InlineMath math="B" /> が決定可能ならば、<InlineMath math="A" /> も決定可能である。</p>
                <p>(2) <InlineMath math="B" /> が帰納的可算ならば、<InlineMath math="A" /> も帰納的可算である。</p>
                <p>(3) <InlineMath math="A" /> が決定可能でないならば、<InlineMath math="B" /> も決定可能でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を帰着とする。(1) <InlineMath math="B" /> の決定機械 <InlineMath math="M_B" /> を使い、入力 <InlineMath math="w" /> に対して <InlineMath math="f(w)" /> を計算し、<InlineMath math="M_B" /> を <InlineMath math="f(w)" /> で動かして、その答えを出力する機械は、<InlineMath math="w \in A \iff f(w) \in B" /> により、<InlineMath math="A" /> の決定機械になる。(2) 同様に、<InlineMath math="M_B" /> を、<InlineMath math="B" /> を受理する機械とすれば、同じ機械が <InlineMath math="A" /> を受理する。(3) は (1) の対偶である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を使えば、新しい問題が決定不能であることを、<InlineMath math="A_{\mathrm{TM}}" /> からの帰着 1 つで示せます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (停止性問題・空性問題・等価性問題の決定不能性)">
                <p>次の 3 つの言語は、決定可能でない。</p>
                <BlockMath math="\mathrm{HALT}, \quad E_{\mathrm{TM}} = \{\langle M \rangle \mid L(M) = \varnothing\}" />
                <BlockMath math="\mathrm{EQ}_{\mathrm{TM}} = \{\langle M_1, M_2 \rangle \mid L(M_1) = L(M_2)\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{HALT}" /> について、Example 4.4-2 より <InlineMath math="A_{\mathrm{TM}} \le_m \mathrm{HALT}" /> であり、Theorem 4.3-3 と Proposition 4.4-1 (3) により、決定可能でない。</p>
                <p className="mt-2"><InlineMath math="E_{\mathrm{TM}}" /> について、<InlineMath math="\overline{A_{\mathrm{TM}}} \le_m E_{\mathrm{TM}}" /> を示す。<InlineMath math="\langle M, w \rangle" /> に対し、機械 <InlineMath math="M_w" /> を、次のように作る。<InlineMath math="M_w" /> は、入力 <InlineMath math="x" /> を無視して、<InlineMath math="M" /> を <InlineMath math="w" /> で動かし、<InlineMath math="M" /> が受理したら受理する。<InlineMath math="f(\langle M, w \rangle) = \langle M_w \rangle" /> とおくと、<InlineMath math="M" /> が <InlineMath math="w" /> を受理するなら <InlineMath math="L(M_w) = \Sigma^*" />、受理しないなら <InlineMath math="L(M_w) = \varnothing" /> である。したがって <InlineMath math="\langle M, w \rangle \notin A_{\mathrm{TM}}" /> と <InlineMath math="\langle M_w \rangle \in E_{\mathrm{TM}}" /> が同値である。<InlineMath math="E_{\mathrm{TM}}" /> が決定可能なら、<InlineMath math="\overline{A_{\mathrm{TM}}}" /> が決定可能になり、したがって、Theorem 4.1-1 により <InlineMath math="A_{\mathrm{TM}}" /> も決定可能になって、Theorem 4.3-3 に反する。</p>
                <p className="mt-2"><InlineMath math="\mathrm{EQ}_{\mathrm{TM}}" /> について、<InlineMath math="E_{\mathrm{TM}} \le_m \mathrm{EQ}_{\mathrm{TM}}" /> を示す。すべての入力を拒否する機械を <InlineMath math="M_\varnothing" /> とし、<InlineMath math="f(\langle M \rangle) = \langle M, M_\varnothing \rangle" /> とおけば、<InlineMath math="L(M) = \varnothing" /> と <InlineMath math="L(M) = L(M_\varnothing)" /> が同値になる。Proposition 4.4-1 (3) により、<InlineMath math="\mathrm{EQ}_{\mathrm{TM}}" /> は決定可能でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>この節の帰着の関係。矢印 <InlineMath math="A \to B" /> は <InlineMath math="A \le_m B" /> を表す。<InlineMath math="A_{\mathrm{TM}}" /> の決定不能性が、右へ向かう矢印に沿って伝わる。</>}>
                <Fig4_4_1 />
            </Figure>

            <ContentBox type="example" title="Example 4.4-3 (機械 M_w の動作)">
                <p><InlineMath math="M" /> を、Example 4.1-1 の <InlineMath math="\{0^n1^n\}" /> を受理する機械とする。<InlineMath math="w = 0011" /> のとき、<InlineMath math="M_w" /> は、<InlineMath math="M" /> を <InlineMath math="0011" /> で動かして受理するので、どの入力 <InlineMath math="x" /> も受理し、<InlineMath math="L(M_w) = \Sigma^* \neq \varnothing" /> である。<InlineMath math="w = 001" /> のときは、<InlineMath math="M" /> が <InlineMath math="001" /> を拒否するので、<InlineMath math="M_w" /> はどの入力も受理せず、<InlineMath math="L(M_w) = \varnothing" /> である。この 2 つの場合に、<InlineMath math="\langle M_w \rangle" /> が <InlineMath math="E_{\mathrm{TM}}" /> に属するかどうかが分かれる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ライスの定理</h2>

            <p className="leading-relaxed">空性問題と等価性問題の決定不能性は、「機械が受理する言語についての問いは、一般には決定できない」という、より大きな現象の例です。これを、一般の形で述べたものが、ライスの定理です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-3 (ライスの定理)">
                <p><InlineMath math="\mathcal{P}" /> を、帰納的可算言語の族の部分集合（言語の性質）とする。ある帰納的可算言語は <InlineMath math="\mathcal{P}" /> に属し、別のある帰納的可算言語は属さないとき（<b>自明でない性質</b>）、次の言語は決定可能でない。</p>
                <BlockMath math="L_{\mathcal{P}} = \{\langle M \rangle \mid L(M) \in \mathcal{P}\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\varnothing \notin \mathcal{P}" /> と仮定する。<InlineMath math="\mathcal{P}" /> に属する言語 <InlineMath math="L_0" /> を 1 つとり、<InlineMath math="L_0 = L(M_0)" /> とする。<InlineMath math="A_{\mathrm{TM}} \le_m L_{\mathcal{P}}" /> を示す。<InlineMath math="\langle M, w \rangle" /> に対し、機械 <InlineMath math="M'" /> を、次のように作る。<InlineMath math="M'" /> は、入力 <InlineMath math="x" /> に対し、まず <InlineMath math="M" /> を <InlineMath math="w" /> で動かす。<InlineMath math="M" /> が受理したら、<InlineMath math="M_0" /> を <InlineMath math="x" /> で動かし、<InlineMath math="M_0" /> が受理したら受理する。</p>
                <p className="mt-2"><InlineMath math="M" /> が <InlineMath math="w" /> を受理するなら <InlineMath math="L(M') = L_0 \in \mathcal{P}" /> であり、受理しないなら <InlineMath math="L(M') = \varnothing \notin \mathcal{P}" /> である。したがって、<InlineMath math="f(\langle M, w \rangle) = \langle M' \rangle" /> は、<InlineMath math="A_{\mathrm{TM}}" /> から <InlineMath math="L_{\mathcal{P}}" /> への帰着になり、Proposition 4.4-1 (3) により、<InlineMath math="L_{\mathcal{P}}" /> は決定可能でない。</p>
                <p className="mt-2"><InlineMath math="\varnothing \in \mathcal{P}" /> のときは、補の性質 <InlineMath math="\neg\mathcal{P}" />（<InlineMath math="\mathcal{P}" /> に属さない言語の全体）を考える。これは自明でなく、<InlineMath math="\varnothing \notin \neg\mathcal{P}" /> なので、前半により <InlineMath math="L_{\neg\mathcal{P}}" /> は決定可能でない。符号が正しい機械について、<InlineMath math="L_{\neg\mathcal{P}}" /> は <InlineMath math="L_{\mathcal{P}}" /> の補集合なので、<InlineMath math="L_{\mathcal{P}}" /> も決定可能でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ライスの定理が使える問題と、使えない問題を区別します。</p>

            <ContentBox type="example" title="Example 4.4-4 (ライスの定理の適用)">
                <p>次の問題は、いずれも、機械の受理する言語についての自明でない性質なので、決定可能でない。(1) <InlineMath math="L(M)" /> は有限か（有限な言語もあり、無限な言語もある）。(2) <InlineMath math="L(M) = \Sigma^*" /> か。(3) <InlineMath math="L(M)" /> は正規か（<InlineMath math="\varnothing" /> は正規、<InlineMath math="\{0^n1^n\}" /> は正規でない）。(4) <InlineMath math="0 \in L(M)" /> か。</p>
                <p className="mt-2">一方、ライスの定理が使えない問題もある。「<InlineMath math="M" /> は状態を 5 個もつか」は、機械の記述についての問いで、受理する言語だけでは決まらないので、定理の対象ではない（この問題は、符号を見れば決定できる）。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果を、これまでの言語の族と対比して、一覧にまとめます。</p>

            <ContentBox type="remark" title="決定問題の一覧と、数理論理学との関係">
                <p>各言語の族について、決定問題の可否は、次のとおりです。ここで、文脈依存言語の空性、文脈自由言語の等価性と全域性の決定不能性は、本書では証明しない既知の結果です。</p>
                <div className="overflow-x-auto my-4">
                    <table className="min-w-full text-sm border border-slate-300 dark:border-slate-600">
                        <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800">
                                <th className="border border-slate-300 dark:border-slate-600 px-3 py-1">問題</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-3 py-1">正規</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-3 py-1">文脈自由</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-3 py-1">文脈依存</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-3 py-1">チューリング機械</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1">所属</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">○</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">○</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">○</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">×</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1">空性</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">○</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">○</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">×</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">×</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1">等価性</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">○</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">×</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">×</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 text-center">×</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>○ は決定可能、× は決定不能を表します。決定不能性は、数理論理学の不完全性定理とも、同じ対角線論法を共有しています。この深い関係は、数理論理学で学べます。</p>
            </ContentBox>

            <p className="leading-relaxed">第 4 章は、ここまでです。計算のモデルを、機械の記憶の制限を緩めることで、段階的に強くしていくと、チューリング機械に至り、そこでは、計算の限界が、はっきりと現れました。第 5 章では、有限オートマトンや文法の理論が、実際のソフトウェアで、どのように使われているかを見ます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>文脈自由文法でも、所属問題と空性問題は決定可能である（Theorem 4.4-1）。</li>
                    <li>写像帰着 <InlineMath math="A \le_m B" /> により、決定不能性が <InlineMath math="A" /> から <InlineMath math="B" /> へ伝わる。停止性問題、空性問題、等価性問題は決定不能である（Theorem 4.4-2）。</li>
                    <li>ライスの定理：機械の受理する言語についての自明でない性質は、すべて決定不能である（Theorem 4.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
