import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function ChomskyHierarchyAndUndecidability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでに、規則の形を制限した 3 種類の文法（右線形、文脈自由、文脈依存）と、それに対応する機械（有限オートマトン、プッシュダウンオートマトン、線形拘束オートマトン）が出てきました。これらを、規則の形だけで分類した階層が、チョムスキー階層です。階層の一番上には、規則に制限のない文法があり、それはチューリング機械と対応します。</p>

            <p className="leading-relaxed">この節では、まず 4 つの型の文法を定義して、型 3 の文法が正規言語に、型 0 の文法が帰納的可算言語に、それぞれ対応することを示します。次に、チューリング機械を符号化して、その動作を模倣する万能機械が存在することと、機械が語を受理するかどうかを判定する問題が、決定不能であることを、対角線論法で証明します。最後に、これらを組み合わせて、階層の各段が真に大きくなっていることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チョムスキー階層</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (チョムスキー階層)">
                <p>文法 <InlineMath math="G = (V, \Sigma, P, S)" /> を、規則 <InlineMath math="\alpha \to \beta" /> の形によって、次のように分類する。ただし、<InlineMath math="\alpha" /> はいずれも非終端記号を含む。</p>
                <p>(型 0) 規則に制限がない（<b>句構造文法</b>、または、<b>制限なし文法</b>）。</p>
                <p>(型 1) すべての規則が <InlineMath math="|\alpha| \le |\beta|" /> をみたす（文脈依存文法。<InlineMath math="S \to \varepsilon" /> の例外は Definition 4.2-1 のとおり）。</p>
                <p>(型 2) すべての規則が <InlineMath math="A \to \beta" />（<InlineMath math="A \in V" />）の形である（文脈自由文法）。</p>
                <p>(型 3) すべての規則が、次のいずれかの形である（<b>右線形文法</b>）。</p>
                <BlockMath math="A \to aB, \qquad A \to a, \qquad A \to \varepsilon" />
                <p>ここで <InlineMath math="A, B \in V" />、<InlineMath math="a \in \Sigma" /> である。型 <InlineMath math="i" /> の文法で生成できる言語を、<b>型 <InlineMath math="i" /> の言語</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (各型の言語の例)">
                <p>言語 <InlineMath math="L_1 = \{w \in \{a, b\}^* \mid w \text{ は } ab \text{ で終わる}\}" /> は、型 3 の文法 <InlineMath math="S \to aS \mid bS \mid aB,\ B \to b" /> で生成される。言語 <InlineMath math="L_2 = \{a^nb^n\}" /> は、型 2 の文法 <InlineMath math="S \to aSb \mid \varepsilon" /> で生成される（Example 3.1-1）が、正規でない（Example 2.2-2）。言語 <InlineMath math="L_3 = \{a^nb^nc^n \mid n \ge 1\}" /> は、型 1 の文法で生成される（Example 4.2-1）が、文脈自由でない（Example 3.4-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">型 3 の文法は、有限オートマトンと対応します。右線形文法の導出は、文字を 1 つ出力しては、非終端記号 1 つに移る列なので、状態遷移の列と同じ形をしているからです。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (正規言語と右線形文法)">
                <p>言語 <InlineMath math="L" /> が正規言語であることと、型 3 の文法で生成されることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) <InlineMath math="L = L(M)" /> となる DFA <InlineMath math="M = (Q, \Sigma, \delta, q_0, F)" /> をとる。非終端記号を <InlineMath math="Q" />、開始記号を <InlineMath math="q_0" /> とし、<InlineMath math="\delta(q, a) = p" /> ごとに規則 <InlineMath math="q \to ap" />、<InlineMath math="q \in F" /> ごとに規則 <InlineMath math="q \to \varepsilon" /> を加える。導出 <InlineMath math="q_0 \Rightarrow a_1q_1 \Rightarrow a_1a_2q_2 \Rightarrow \cdots" /> は、<InlineMath math="M" /> の状態の列そのものであり、最後に <InlineMath math="q \to \varepsilon" /> で終わるのは、受理状態に着くときだけなので、<InlineMath math="L(G) = L" /> である。</p>
                <p className="mt-2">(⇐) 型 3 の文法 <InlineMath math="G" /> から、NFA を作る。状態は <InlineMath math="V \cup \{f\}" />（<InlineMath math="f" /> は新しい状態）、初期状態は <InlineMath math="S" /> とし、規則 <InlineMath math="A \to aB" /> は <InlineMath math="B \in \delta(A, a)" />、規則 <InlineMath math="A \to a" /> は <InlineMath math="f \in \delta(A, a)" /> とする。受理状態は、規則 <InlineMath math="A \to \varepsilon" /> をもつ <InlineMath math="A" /> と <InlineMath math="f" /> とする。導出と、状態の列の対応から、<InlineMath math="L(N) = L(G)" /> となり、Theorem 1.3-1 により、<InlineMath math="L(G)" /> は正規言語である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">型 2 と型 1 の関係は、チョムスキー標準形から従います。標準形の規則は、語を縮めないからです。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (文脈自由言語は文脈依存言語)">
                <p>文脈自由言語は、文脈依存言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>文脈自由言語 <InlineMath math="L" /> に対し、Theorem 3.2-1 により、チョムスキー標準形の文法 <InlineMath math="G" /> で <InlineMath math="L(G) = L" /> となるものがある。標準形の規則 <InlineMath math="A \to BC" /> と <InlineMath math="A \to a" /> は、左辺より右辺が短くならず、規則 <InlineMath math="S \to \varepsilon" /> は、<InlineMath math="S" /> が右辺に現れないので、例外として許される。したがって <InlineMath math="G" /> は文脈依存文法である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">型 0 の文法は、規則の制限が全くないので、語を縮めたり、長くしたりしながら、いくらでも計算を進められます。これは、チューリング機械の動作と、同じ力をもちます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (型 0 の言語と帰納的可算言語)">
                <p>言語 <InlineMath math="L" /> が型 0 の言語であることと、帰納的可算言語であることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(⇒) 型 0 の文法 <InlineMath math="G" /> に対し、非決定性 TM <InlineMath math="N" /> を、次のように作る。入力 <InlineMath math="w" /> を保存し、テープに現在の形（初めは <InlineMath math="S" />）を書く。非決定的に、規則 <InlineMath math="\alpha \to \beta" /> と、現在の形に <InlineMath math="\alpha" /> が現れる位置を選び、その部分を <InlineMath math="\beta" /> に書き換える（長さが変わるときは、右側をずらす）。これをくり返し、現在の形が <InlineMath math="w" /> と一致したら、受理する。<InlineMath math="N" /> は <InlineMath math="L(G)" /> を受理し、Theorem 4.1-3 により、決定性の機械にできる。</p>
                <p className="mt-2">(⇐) これは概略である。TM <InlineMath math="M" /> に対し、Theorem 4.2-2 と同じ方法で、各セルを、元の入力の文字と、現在のテープの内容（と状態）の組で表す。ただし、LBA と違って、テープは、入力の範囲を超えて使われるので、第 1 成分が <InlineMath math="\varepsilon" /> のセルを、後ろに、任意個数だけ生成できるようにする。<InlineMath math="M" /> の遷移は、隣り合うセルの、第 2 成分の書き換えとして模倣する。<InlineMath math="M" /> が受理したら、第 1 成分が <InlineMath math="\varepsilon" /> のセルを、語を縮める規則で消して、第 1 成分（元の入力の語）だけを残す。この文法は、<InlineMath math="M" /> が受理する語を、過不足なく生成する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チューリング機械の符号化と万能機械</h2>

            <p className="leading-relaxed">チューリング機械は有限個の要素からなるので、機械そのものを、文字列に書いて、別の機械への入力にできます。「機械を入力として受け取る機械」を考えることで、計算の限界を、厳密に議論できるようになります。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (符号化と A_TM)">
                <p>チューリング機械 <InlineMath math="M" /> を、固定した方法で、文字列 <InlineMath math="\langle M \rangle" /> に書いたものを、<InlineMath math="M" /> の<b>符号（encoding）</b>という。機械 <InlineMath math="M" /> と語 <InlineMath math="w" /> の組の符号を <InlineMath math="\langle M, w \rangle" /> と書く。次の言語を、<b>受理問題の言語</b>という。</p>
                <BlockMath math="A_{\mathrm{TM}} = \{\langle M, w \rangle \mid M \text{ は } w \text{ を受理する}\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (符号化の一例)">
                <p>状態に <InlineMath math="q_1, q_2, \ldots" />、テープ記号に <InlineMath math="a_1, a_2, \ldots" /> と番号を付け、遷移 <InlineMath math="\delta(q_i, a_j) = (q_k, a_l, D)" /> を、<InlineMath math="0^i10^j10^k10^l10^d" />（<InlineMath math="D = L" /> なら <InlineMath math="d = 1" />、<InlineMath math="D = R" /> なら <InlineMath math="d = 2" />）で表す。遷移を 11 で区切って並べれば、機械全体が <InlineMath math="\{0, 1\}" /> 上の語になる。たとえば、<InlineMath math="a_1 = 0" />、<InlineMath math="a_3 = X" /> として、遷移 <InlineMath math="\delta(q_1, 0) = (q_2, X, R)" /> は、次の語になる。</p>
                <BlockMath math="0\,1\,0\,1\,00\,1\,000\,1\,00 = 0101001000100" />
                <p className="mt-2">逆に、この規則に従わない文字列は、どの機械の符号でもないので、符号が正しいかどうかは、機械で判定できる。</p>
            </ContentBox>

            <p className="leading-relaxed">受理問題の言語が、少なくとも認識可能であることは、機械の動作を、そのまま模倣する機械が作れることから従います。これを、万能チューリング機械といいます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (万能チューリング機械)">
                <p><InlineMath math="L(U) = A_{\mathrm{TM}}" /> となるチューリング機械 <InlineMath math="U" /> が存在する。すなわち <InlineMath math="A_{\mathrm{TM}}" /> は、帰納的可算言語である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3 テープの機械 <InlineMath math="U" /> を作る。入力 <InlineMath math="\langle M, w \rangle" /> に対し、符号が正しいことを確かめ、第 1 テープに <InlineMath math="\langle M \rangle" />、第 2 テープに <InlineMath math="w" />（<InlineMath math="M" /> のテープの模倣）、第 3 テープに <InlineMath math="M" /> の現在の状態を書く。<InlineMath math="U" /> は、第 3 テープの状態と、第 2 テープのヘッドの下の記号から、第 1 テープの遷移の表を探して、遷移を見つけ、第 2 テープと第 3 テープを、それに従って更新する。<InlineMath math="M" /> が受理状態に着いたら受理し、拒否状態に着いたら拒否する。<InlineMath math="M" /> が停止しなければ、<InlineMath math="U" /> も停止しない。したがって <InlineMath math="U" /> は <InlineMath math="A_{\mathrm{TM}}" /> を受理し、Theorem 4.1-2 により、1 テープの機械にできる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">決定不能な問題</h2>

            <p className="leading-relaxed">万能機械は、停止しない入力で、停止しません。もし、「機械が語を受理するか」を、必ず答える機械が作れたら、万能機械の欠点を補えますが、実は、そのような機械は存在しません。カントールの対角線論法（2-4 素朴集合論 の Theorem 5.3-1）と、同じ形の論法で示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-3 (A_TM は決定不能)">
                <p><InlineMath math="A_{\mathrm{TM}}" /> は決定可能でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_{\mathrm{TM}}" /> を判定する決定機械 <InlineMath math="H" /> が存在すると仮定する。<InlineMath math="H" /> は、<InlineMath math="\langle M, w \rangle" /> に対し、<InlineMath math="M" /> が <InlineMath math="w" /> を受理するなら受理し、そうでないなら（受理しないで止まらない場合も）拒否して停止する。この <InlineMath math="H" /> を使い、機械 <InlineMath math="D" /> を、次のように作る。</p>
                <p className="mt-2"><InlineMath math="D" /> は、入力 <InlineMath math="\langle M \rangle" /> に対し、<InlineMath math="H" /> を <InlineMath math="\langle M, \langle M \rangle \rangle" /> で動かし、<InlineMath math="H" /> が受理したら拒否し、<InlineMath math="H" /> が拒否したら受理する。<InlineMath math="H" /> が決定機械なので、<InlineMath math="D" /> も、必ず停止する。</p>
                <p className="mt-2">では、<InlineMath math="D" /> を、自分自身の符号 <InlineMath math="\langle D \rangle" /> に適用したら、どうなるか。<InlineMath math="D" /> が <InlineMath math="\langle D \rangle" /> を受理するなら、<InlineMath math="H" /> が <InlineMath math="\langle D, \langle D \rangle \rangle" /> を受理するので、<InlineMath math="D" /> の定義により、<InlineMath math="D" /> は <InlineMath math="\langle D \rangle" /> を拒否する。逆に、<InlineMath math="D" /> が <InlineMath math="\langle D \rangle" /> を受理しないなら、<InlineMath math="H" /> は拒否するので、<InlineMath math="D" /> は受理する。どちらも矛盾である。したがって、<InlineMath math="H" /> は存在しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、補集合について、次のことがわかります。</p>

            <ContentBox type="example" title="Example 4.3-3 (補集合は認識可能でない)">
                <p>補集合 <InlineMath math="\overline{A_{\mathrm{TM}}}" /> は、帰納的可算でない。実際、Theorem 4.3-2 により <InlineMath math="A_{\mathrm{TM}}" /> は帰納的可算である。もし <InlineMath math="\overline{A_{\mathrm{TM}}}" /> も帰納的可算なら、Theorem 4.1-1 により <InlineMath math="A_{\mathrm{TM}}" /> は決定可能になり、Theorem 4.3-3 に反する。したがって、<InlineMath math="A_{\mathrm{TM}}" /> は、「語を受理する機械は作れるが、受理しないことを確かめる機械は作れない」問題である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">階層の厳密性</h2>

            <p className="leading-relaxed">これまでの結果を合わせると、言語の族が、真の包含関係で並ぶことがわかります。最も微妙な部分は、「文脈依存言語は決定可能だが、決定可能な言語がすべて文脈依存とは限らない」ことで、これは、文法を番号づけて、対角線論法を使って示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-4 (言語の階層)">
                <p>正規言語、文脈自由言語、文脈依存言語、決定可能な言語、帰納的可算言語の族は、次のように真に包含される。</p>
                <BlockMath math="\mathrm{REG} \subsetneq \mathrm{CFL} \subsetneq \mathrm{CSL} \subsetneq \mathrm{DEC} \subsetneq \mathrm{RE}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\mathrm{REG} \subsetneq \mathrm{CFL}" />) 型 3 の文法は型 2 でもあるので、Proposition 4.3-1 から包含が従う。<InlineMath math="\{a^nb^n\}" /> は、文脈自由だが、正規でない（Example 3.1-1、Example 2.2-2）。</p>
                <p className="mt-2">(<InlineMath math="\mathrm{CFL} \subsetneq \mathrm{CSL}" />) 包含は Proposition 4.3-2 による。<InlineMath math="\{a^nb^nc^n\}" /> は、文脈依存だが、文脈自由でない（Proposition 4.2-1、Example 3.4-1）。</p>
                <p className="mt-2">(<InlineMath math="\mathrm{CSL} \subsetneq \mathrm{DEC}" />) 包含は Theorem 4.2-3 による。真の包含を示す。アルファベット <InlineMath math="\{0, 1\}" /> 上の文脈依存文法を、符号の長さ順（同じ長さでは辞書式順序）に並べて <InlineMath math="G_1, G_2, \ldots" /> とし、語も同様に <InlineMath math="w_1, w_2, \ldots" /> と並べる。<InlineMath math="L_{\mathrm{diag}} = \{w_i \mid w_i \notin L(G_i)\}" /> とおく。<InlineMath math="L_{\mathrm{diag}}" /> は決定可能である。入力 <InlineMath math="w" /> に対し、<InlineMath math="w = w_i" /> となる <InlineMath math="i" /> を求め、<InlineMath math="G_i" /> を復元して、Theorem 4.2-3 のアルゴリズムで <InlineMath math="w_i \in L(G_i)" /> かを判定し、答えを反転すればよい。一方、<InlineMath math="L_{\mathrm{diag}} = L(G_j)" /> となる <InlineMath math="j" /> があるとすると、<InlineMath math="w_j \in L_{\mathrm{diag}}" /> は <InlineMath math="w_j \notin L(G_j) = L_{\mathrm{diag}}" /> と同値で、矛盾する。したがって <InlineMath math="L_{\mathrm{diag}}" /> は文脈依存でない。</p>
                <p className="mt-2">(<InlineMath math="\mathrm{DEC} \subsetneq \mathrm{RE}" />) 包含は定義から明らかである。<InlineMath math="A_{\mathrm{TM}}" /> は、帰納的可算（Theorem 4.3-2）だが決定可能でない（Theorem 4.3-3）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>チョムスキー階層。内側から、正規言語、文脈自由言語、文脈依存言語、決定可能な言語、帰納的可算言語の順に、真に含まれる。各段に、代表的な言語を添えた。</>}>
                <Fig4_3_1 />
            </Figure>

            <ContentBox type="example" title="Example 4.3-4 (階層の中の位置)">
                <p>言語を、階層の中の位置で整理する。<InlineMath math="(ab)^*" /> は正規言語である。<InlineMath math="\{a^nb^n\}" /> は、文脈自由言語で、正規言語ではない。<InlineMath math="\{a^nb^nc^n\}" /> は、文脈依存言語で、文脈自由言語ではない。Theorem 4.3-4 の <InlineMath math="L_{\mathrm{diag}}" /> は、決定可能で、文脈依存言語ではない。<InlineMath math="A_{\mathrm{TM}}" /> は、帰納的可算で、決定可能でない。補集合 <InlineMath math="\overline{A_{\mathrm{TM}}}" /> は、帰納的可算ですらない（Example 4.3-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">階層の証明の方法について、補足します。</p>

            <ContentBox type="remark" title="対角線論法の役割">
                <p>この節の主な結果は、すべて対角線論法で示されました。言語は非可算個あるのに、機械は可算個しかない（Proposition 1.1-4）という個数の議論からも、ほとんどの言語が帰納的可算でないことがわかります。対角線論法は、さらに、具体的な言語（<InlineMath math="A_{\mathrm{TM}}" />）が、決定不能であることを示してくれます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、決定不能な問題が、受理問題だけではないことを、帰着という方法で示し、ライスの定理で、機械の性質に関する問題の大半が決定不能であることを証明します。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>文法を規則の形で分類したチョムスキー階層の型 3、型 2、型 1、型 0 は、順に、正規言語、文脈自由言語、文脈依存言語、帰納的可算言語に対応する（Proposition 4.3-1、Proposition 4.3-2、Theorem 4.3-1）。</li>
                    <li>チューリング機械は符号化でき、動作を模倣する万能機械が存在する。受理問題の言語 <InlineMath math="A_{\mathrm{TM}}" /> は帰納的可算だが、決定可能でない（Theorem 4.3-2、Theorem 4.3-3）。</li>
                    <li>階層の各段は、真に大きくなっている（Theorem 4.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
