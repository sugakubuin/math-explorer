import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421j } from '../figures/Figures';

export default function RepresentabilityInQ() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、証明の関係は原始再帰的な述語になりました。次は、この述語を算術の論理式として書き、理論の中で扱えるようにします。そのためには、足し算と掛け算だけで、列の操作や再帰を書けなければなりません。</p>

            <p className="leading-relaxed">表現するために理論が必要とする力は、意外に小さいことが分かります。帰納法の公理をまったく使わない、有限個の公理だけで足ります。この有限性は、後で述語論理の決定不可能性を示すときに効いてきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロビンソン算術とシグマ1の論理式</h2>

            <p className="leading-relaxed">帰納法を除いた弱い理論を用意します。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (ロビンソン算術)">
                <p>言語 <InlineMath math="\mathcal{L}_{\mathrm{A}}" /> の次の7個の公理からなる理論を<b>ロビンソン算術</b>（Robinson arithmetic）といい、<InlineMath math="\mathrm{Q}" /> と書く。自由変数は全称閉包をとる。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>(A1) <InlineMath math="S x \neq 0" />、(A2) <InlineMath math="S x = S y \to x = y" /></li>
                    <li>(A3) <InlineMath math="x + 0 = x" />、(A4) <InlineMath math="x + S y = S(x + y)" /></li>
                    <li>(A5) <InlineMath math="x \cdot 0 = 0" />、(A6) <InlineMath math="x \cdot S y = x \cdot y + x" /></li>
                    <li>(A7) <InlineMath math="x = 0 \lor \exists u \, (x = S u)" /></li>
                </ul>
                <p className="mt-2"><InlineMath math="x \leq y" /> は <InlineMath math="\exists z \, (z + x = y)" /> の略記とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (Qが弱いこと)">
                <p>PA は (A7) を帰納法で証明するので、<InlineMath math="\mathrm{Q}" /> は PA より弱い。実際、<InlineMath math="\mathrm{Q}" /> は <InlineMath math="\forall x \, (0 + x = x)" /> を証明しない。自然数に2個の新しい元を付け加え、<InlineMath math="\mathrm{Q}" /> の公理を守りながら加法を定義すると、この式が成り立たないモデルが作れるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">一方、具体的な数についての計算は、<InlineMath math="\mathrm{Q}" /> でも正しくできます。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (数項の性質)">
                <p>自然数 <InlineMath math="m, n" /> の数項について、<InlineMath math="\mathrm{Q}" /> は次を証明する。</p>
                <p className="mt-2">(1) <InlineMath math="\overline{m} + \overline{n} = \overline{m + n}" />、<InlineMath math="\overline{m} \cdot \overline{n} = \overline{m n}" />、および <InlineMath math="m \neq n" /> ならば <InlineMath math="\overline{m} \neq \overline{n}" /></p>
                <p className="mt-2">(2) <InlineMath math="x \leq \overline{n}" /> は <InlineMath math="x = \overline{0} \lor \dots \lor x = \overline{n}" /> と同値である</p>
                <p className="mt-2">(3) <InlineMath math="x \leq \overline{n} \lor \overline{n} \leq x" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) は、PA の場合の証明（3-15 数理論理学I の Proposition 6.1-2 と 3-15 数理論理学I の Proposition 6.1-3）が、理論の外の帰納法と (A1) から (A7) だけを使うので、そのまま成り立つ。</p>
                <p className="mt-2">(3) を、理論の外の <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 0" /> は、(A3) により <InlineMath math="x + 0 = x" /> なので <InlineMath math="0 \leq x" /> である。<InlineMath math="n + 1" /> のとき、<InlineMath math="x = 0" /> なら <InlineMath math="x \leq \overline{n + 1}" /> である。<InlineMath math="x = S u" /> なら、帰納法の仮定により <InlineMath math="u \leq \overline{n}" /> か <InlineMath math="\overline{n} \leq u" /> である。<InlineMath math="z + u = \overline{n}" /> なら (A4) より <InlineMath math="z + x = \overline{n + 1}" />、<InlineMath math="z + \overline{n} = u" /> なら <InlineMath math="z + \overline{n + 1} = x" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">表現に使う論理式は、量化子の形で分類します。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (シグマ1の論理式)">
                <p>原子式（<InlineMath math="t = s" />、<InlineMath math="t \leq s" />）から、否定、結合子、有界な量化 <InlineMath math="\forall x \leq t" />、<InlineMath math="\exists x \leq t" />（<InlineMath math="x" /> は <InlineMath math="t" /> に現れない）だけで作られる論理式を <b><InlineMath math="\Delta_0" /> 論理式</b>という。<InlineMath math="\Delta_0" /> 論理式 <InlineMath math="\theta" /> に対する <InlineMath math="\exists z \, \theta" /> の形の論理式を <b><InlineMath math="\Sigma_1" /> 論理式</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (整除と素数)">
                <p>「<InlineMath math="x" /> は <InlineMath math="y" /> を割り切る」は <InlineMath math="\exists q \leq y \, (x \cdot q = y)" /> で、<InlineMath math="\Delta_0" /> である。「<InlineMath math="x" /> は素数である」も、約数の量化を <InlineMath math="x" /> 以下に制限すれば <InlineMath math="\Delta_0" /> で書ける。「<InlineMath math="x" /> は停止する」のように、探索の上限がない性質が <InlineMath math="\Sigma_1" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">弱い理論でも、存在を述べる真な文はすべて証明できます。これがこの節の第1の主役です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (シグマ1完全性)">
                <p>自然数の構造 <InlineMath math="\mathbb{N}" /> で真である <InlineMath math="\Sigma_1" /> 文は、<InlineMath math="\mathrm{Q}" /> で証明できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉項 <InlineMath math="t" /> の値を <InlineMath math="v" /> とすると、補題の (1) を項の構造に沿って使えば <InlineMath math="\mathrm{Q} \vdash t = \overline{v}" /> である。次に、<InlineMath math="\Delta_0" /> 文は真なら証明でき、偽なら否定が証明できることを、式の構造の帰納法で示す。原子式 <InlineMath math="t = s" /> は (1) による。<InlineMath math="t \leq s" /> は、値 <InlineMath math="m \leq n" /> なら <InlineMath math="\overline{n - m} + \overline{m} = \overline{n}" /> により、<InlineMath math="m \gt n" /> なら (2) と (1) により否定が出る。結合子は帰納法の仮定から明らかに扱える。有界な量化は、(2) により有限個の数項の場合に分かれ、各場合に帰納法の仮定を使う。</p>
                <p className="mt-2">真な <InlineMath math="\Sigma_1" /> 文 <InlineMath math="\exists z \, \theta(z)" /> には、<InlineMath math="\theta(\overline{k})" /> が真である <InlineMath math="k" /> がある。<InlineMath math="\mathrm{Q} \vdash \theta(\overline{k})" /> だから、<InlineMath math="\mathrm{Q} \vdash \exists z \, \theta(z)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベータ関数と表現定理</h2>

            <p className="leading-relaxed">残る問題は、原始再帰を1つの論理式にすることです。「計算の途中の値の列がある」と言うために、任意の長さの有限列を2つの数で表します。</p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (ベータ関数)">
                <p><InlineMath math="\beta(a, b, i)" /> を、<InlineMath math="a" /> を <InlineMath math="1 + (i + 1) b" /> で割った余りとする。任意の有限列 <InlineMath math="a_0, \dots, a_{k-1}" /> に対し、<InlineMath math="\beta(a, b, i) = a_i" />（<InlineMath math="i \lt k" />）となる <InlineMath math="a, b" /> がある。また、<InlineMath math="z = \beta(a, b, i)" /> は <InlineMath math="\Delta_0" /> 論理式で表せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m" /> を <InlineMath math="k" /> とすべての <InlineMath math="a_i" /> より大きい数とし、<InlineMath math="b = m!" /> とする。法 <InlineMath math="c_i = 1 + (i + 1) b" /> は互いに素である。実際、素数 <InlineMath math="p" /> が <InlineMath math="c_i" /> と <InlineMath math="c_j" />（<InlineMath math="i \lt j" />）を割り切れば、<InlineMath math="p" /> は <InlineMath math="(j - i) b" /> を割り切る。<InlineMath math="j - i \lt k \leq m" /> だから <InlineMath math="j - i" /> は <InlineMath math="b" /> を割り切るので <InlineMath math="p" /> は <InlineMath math="b" /> を割り切り、<InlineMath math="c_i" /> と <InlineMath math="b" /> の公約数となって矛盾する。また <InlineMath math="a_i \lt b \lt c_i" /> である。中国剰余定理により、各 <InlineMath math="i" /> で <InlineMath math="a \equiv a_i \pmod{c_i}" /> となる <InlineMath math="a" /> がある。<InlineMath math="z = \beta(a, b, i)" /> は次の式で表せる。</p>
                <BlockMath math="\exists q \leq a \, (a = q \cdot c_i + z) \land z \leq (i+1) \cdot b" />
                <p className="mt-2">ここで <InlineMath math="c_i" /> は項 <InlineMath math="S((i + 1) \cdot b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの数への符号化を、長さ2の列で実際に計算します。</p>

            <ContentBox type="example" title="Example 3.2-3 (ベータ関数の実例)">
                <p>列 <InlineMath math="(1, 2)" /> を考える。<InlineMath math="b = 3! = 6" /> とすると法は <InlineMath math="7, 13" /> である。<InlineMath math="a \equiv 1 \pmod 7" />、<InlineMath math="a \equiv 2 \pmod{13}" /> の解として <InlineMath math="a = 15" /> がとれ、<InlineMath math="\beta(15, 6, 0) = 1" />、<InlineMath math="\beta(15, 6, 1) = 2" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">ベータ関数があれば、原始再帰も1本の式で書けます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (グラフの定義可能性)">
                <p>再帰的部分関数 <InlineMath math="f" /> のグラフは、<InlineMath math="\mathbb{N}" /> において <InlineMath math="\Sigma_1" /> 論理式で定義できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基本関数のグラフは原子式である。<InlineMath math="\Sigma_1" /> 論理式の集まりは、<InlineMath math="\mathbb{N}" /> での意味において、「かつ」、存在量化、有界な全称量化で閉じている。複数の存在量化は、上限となる1つの数 <InlineMath math="w" /> を存在させて <InlineMath math="w" /> 以下の量化にまとめればよく、有界な全称量化の内側の存在は、全体の上限を先に存在させて外へ出せる。</p>
                <p className="mt-2">合成は、途中の値 <InlineMath math="u_i" /> の存在を述べる。原始再帰 <InlineMath math="y = f(\vec{x}, n)" /> は、ベータ関数で値の列を符号化する <InlineMath math="a, b" /> があり、第 <InlineMath math="0" /> 項が <InlineMath math="g(\vec{x})" />、各 <InlineMath math="i \lt n" /> で第 <InlineMath math="i + 1" /> 項が <InlineMath math="h(\vec{x}, i, \beta(a, b, i))" />、第 <InlineMath math="n" /> 項が <InlineMath math="y" />、と述べる。最小化 <InlineMath math="y = \mu z \, [g(\vec{x}, z) = 0]" /> は、<InlineMath math="g(\vec{x}, y) = 0" /> であり、すべての <InlineMath math="z \lt y" /> で <InlineMath math="0" /> でない値が存在する、と述べる。いずれも <InlineMath math="\Sigma_1" /> の形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">階乗の定義で、原始再帰の書き換えを具体的に見ます。</p>

            <ContentBox type="example" title="Example 3.2-4 (階乗の定義)">
                <p><InlineMath math="y = n!" /> は、次を述べる <InlineMath math="\Sigma_1" /> 式である。<InlineMath math="a, b" /> が存在し、<InlineMath math="\beta(a, b, 0) = 1" />、すべての <InlineMath math="i \lt n" /> で <InlineMath math="\beta(a, b, i + 1) = (i + 1) \cdot \beta(a, b, i)" />、そして <InlineMath math="\beta(a, b, n) = y" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">あとは、この定義を理論の中の証明に持ち上げるだけです。</p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (表現定理)">
                <p>全域の再帰関数 <InlineMath math="f" /> に対し、<InlineMath math="\Sigma_1" /> 論理式 <InlineMath math="\delta(x, y)" /> で、各 <InlineMath math="n" /> について次をみたすものがある。</p>
                <BlockMath math="\mathrm{Q} \vdash \forall y \, (\delta(\overline{n}, y) \leftrightarrow y = \overline{f(n)})" />
                <p className="mt-2">また、決定可能な関係は <InlineMath math="\mathrm{Q}" /> で表現される。多変数でも同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y = f(x)" /> が <InlineMath math="\exists z \, \theta(x, y, z)" />（<InlineMath math="\theta" /> は <InlineMath math="\Delta_0" />）で定義されるとする。次の式を <InlineMath math="\delta(x, y)" /> とする。</p>
                <BlockMath math="\begin{aligned} \exists s \, [\, &y \leq s \land \exists z \leq s \, \theta(x, y, z) \\ &\land \forall y' \leq s \, \forall z' \leq s \\ &\quad (\theta(x, y', z') \to y' = y) \,] \end{aligned}" />
                <p className="mt-2"><InlineMath math="m = f(n)" /> とし、<InlineMath math="\theta(\overline{n}, \overline{m}, \overline{z_0})" /> が真となる <InlineMath math="z_0" /> をとり、<InlineMath math="s_0 = \max(m, z_0)" /> とする。上限 <InlineMath math="s_0" /> についての一意性の文は真な <InlineMath math="\Delta_0" /> 文なので <InlineMath math="\mathrm{Q}" /> で証明でき、<InlineMath math="\mathrm{Q} \vdash \delta(\overline{n}, \overline{m})" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\mathrm{Q}" /> の中で <InlineMath math="\delta(\overline{n}, y)" /> とその <InlineMath math="s" /> をとる。補題の (3) により <InlineMath math="s_0 \leq s" /> か <InlineMath math="s \leq \overline{s_0}" /> である。前者では、<InlineMath math="s" /> の一意性の条件を <InlineMath math="\overline{m}, \overline{z_0}" /> に適用して <InlineMath math="\overline{m} = y" /> を得る。後者では、(2) により <InlineMath math="s" /> も <InlineMath math="y" /> も証人 <InlineMath math="z" /> も <InlineMath math="s_0" /> 以下の数項のどれかなので、<InlineMath math="s_0" /> についての一意性の文から <InlineMath math="y = \overline{m}" /> となる。</p>
                <p className="mt-2">決定可能な関係 <InlineMath math="R" /> には、特性関数を表現する <InlineMath math="\delta" /> をとり、<InlineMath math="\delta(x, \overline{1})" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">表現の意味を、偶数の判定で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-5 (偶数の場合)">
                <p>「<InlineMath math="n" /> は偶数」は <InlineMath math="\exists y \leq x \, (y + y = x)" /> という <InlineMath math="\Delta_0" /> 式で表現される。<InlineMath math="n = 4" /> なら <InlineMath math="\mathrm{Q}" /> は <InlineMath math="\overline{2} + \overline{2} = \overline{4}" /> により肯定し、<InlineMath math="n = 3" /> なら <InlineMath math="y" /> の候補 <InlineMath math="0, 1, 2, 3" /> をすべて否定する。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>表現定理の流れ。再帰関数のグラフを定義し、有限個の公理で証明に持ち上げる</>}>
                <Fig421j />
            </Figure>

            <ContentBox type="remark" title="帰納法が要らない理由">
                <p>表現定理が述べるのは、具体的な数 <InlineMath math="n" /> ごとの証明の存在です。<InlineMath math="n" /> が決まれば、有限回の計算をなぞるだけなので、帰納法は必要ありません。すべての <InlineMath math="x" /> についての一般法則を理論の中で証明するには、帰納法が必要になります。第二不完全性定理で PA が必要になるのは、そのためです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で使う言葉を整理すると、「表現される」とは、真偽が具体的な数ごとに理論の証明で確認できることです。第1の定理がその確認を真な存在の文について与え、第2の定理が再帰関数全体に広げました。帰納法を使わずに済んだことは、後で本質的な決定不可能性を示すときに重要になります。</p>

            <p className="leading-relaxed">表現定理は、次の節の対角化を支える土台になります。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Q}" /> は帰納法をもたない有限公理の算術で、数項の計算と有界な範囲の性質を証明できる。</li>
                    <li>真な <InlineMath math="\Sigma_1" /> 文は <InlineMath math="\mathrm{Q}" /> で証明できる（<InlineMath math="\Sigma_1" /> 完全性）。</li>
                    <li>すべての再帰関数と決定可能な関係は、<InlineMath math="\mathrm{Q}" /> で表現される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
