import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SymmetricAndAlternatingTensors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                内積は <InlineMath math="g(v, w) = g(w, v)" /> を満たし、行列式やクロス積は変数を入れ替えると符号が変わります。このように、テンソルの因子の入れ替えに対するふるまいで特別なものが、対称テンソルと交代テンソルです。この節では、対称群 <InlineMath math="S_k" />（2-8 群論I §7.1）が <InlineMath math="V^{\otimes k}" /> に因子の並べ替えとして作用することを確かめ、その平均をとる対称化作用素・交代化作用素を定義して、対称テンソル・交代テンソルの空間の次元を求めます。交代テンソルは Chapter 4 の外積代数と密接に関係します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">置換の作用</h2>

            <p className="leading-relaxed">
                純粋テンソル <InlineMath math="v_1 \otimes \cdots \otimes v_k" /> の因子を並べ替える操作を、<InlineMath math="V^{\otimes k}" /> 全体の線形写像として定めます。純粋テンソルでない元もあるので、普遍性を使います。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (置換の作用)">
                <p><InlineMath math="\sigma \in S_k" /> に対し、<InlineMath math="(v_1, \ldots, v_k) \mapsto v_{\sigma^{-1}(1)} \otimes \cdots \otimes v_{\sigma^{-1}(k)}" /> は <InlineMath math="k" /> 重線形なので、普遍性から</p>
                <BlockMath math="\sigma \cdot (v_1 \otimes \cdots \otimes v_k) = v_{\sigma^{-1}(1)} \otimes \cdots \otimes v_{\sigma^{-1}(k)}" />
                <p>を満たす線形写像 <InlineMath math="T \mapsto \sigma \cdot T" />（<InlineMath math="V^{\otimes k} \to V^{\otimes k}" />）が定まる。これを <InlineMath math="\sigma" /> の<b>作用（action）</b>という。右辺の第 <InlineMath math="\sigma(i)" /> 位置には <InlineMath math="v_i" /> がある。つまり第 <InlineMath math="i" /> 因子が第 <InlineMath math="\sigma(i)" /> 位置に移る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (作用の計算)">
                <p>(1) <InlineMath math="k = 3" />、<InlineMath math="\sigma = (1\ 2\ 3)" />（<InlineMath math="1 \mapsto 2 \mapsto 3 \mapsto 1" />）とする。<InlineMath math="\sigma^{-1}(1) = 3" />、<InlineMath math="\sigma^{-1}(2) = 1" />、<InlineMath math="\sigma^{-1}(3) = 2" /> なので</p>
                <BlockMath math="\sigma \cdot (a \otimes b \otimes c) = c \otimes a \otimes b" />
                <p>である。第 1 因子 <InlineMath math="a" /> は第 2 位置へ、第 2 因子 <InlineMath math="b" /> は第 3 位置へ、第 3 因子 <InlineMath math="c" /> は第 1 位置へ移っている。</p>
                <p className="mt-2">(2) 互換 <InlineMath math="\tau = (1\ 2)" /> は <InlineMath math="\tau \cdot (a \otimes b \otimes c) = b \otimes a \otimes c" /> と最初の <InlineMath math="2" /> つの因子を入れ替える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\sigma^{-1}" /> を使って定義したのは、次の性質（置換の積と作用の合成が対応すること）を成り立たせるためです。置換の積 <InlineMath math="\sigma\tau" /> は「先に <InlineMath math="\tau" />、次に <InlineMath math="\sigma" />」の合成 <InlineMath math="\sigma \circ \tau" /> を表します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (作用の両立性)">
                <p><InlineMath math="\sigma, \tau \in S_k" />、<InlineMath math="T \in V^{\otimes k}" /> について</p>
                <BlockMath math="\sigma \cdot (\tau \cdot T) = (\sigma\tau) \cdot T" />
                <p>が成り立ち、恒等置換 <InlineMath math="\mathrm{id}" /> の作用は恒等写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺は <InlineMath math="T" /> について線形なので、純粋テンソル <InlineMath math="T = v_1 \otimes \cdots \otimes v_k" /> で確かめればよい。<InlineMath math="w_i = v_{\tau^{-1}(i)}" /> とおくと <InlineMath math="\tau \cdot T = w_1 \otimes \cdots \otimes w_k" /> であり、</p>
                <BlockMath math="\sigma \cdot (\tau \cdot T) = w_{\sigma^{-1}(1)} \otimes \cdots \otimes w_{\sigma^{-1}(k)}" />
                <p>である。その第 <InlineMath math="i" /> 因子は <InlineMath math="w_{\sigma^{-1}(i)} = v_{\tau^{-1}(\sigma^{-1}(i))} = v_{(\sigma\tau)^{-1}(i)}" /> なので、これは <InlineMath math="(\sigma\tau) \cdot T" /> に等しい。恒等置換については定義から明白に <InlineMath math="\mathrm{id} \cdot T = T" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称テンソルと対称化</h2>

            <p className="leading-relaxed">
                どの並べ替えでも変わらないテンソルを考えます。任意のテンソルからそのようなテンソルを作るには、すべての並べ替えの平均をとればよいでしょう。平均をとるために <InlineMath math="k!" /> で割るので、<b>以下この節と Chapter 4 の一部では、<InlineMath math="K" /> の標数は <InlineMath math="0" /> とします</b>（<InlineMath math="K = \mathbb{Q}, \mathbb{R}, \mathbb{C}" /> など。このとき <InlineMath math="k!" /> は <InlineMath math="K" /> で可逆です）。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (対称テンソルと対称化作用素)">
                <p><InlineMath math="T \in V^{\otimes k}" /> が、すべての <InlineMath math="\sigma \in S_k" /> について</p>
                <BlockMath math="\sigma \cdot T = T" />
                <p>を満たすとき、<InlineMath math="T" /> を<b>対称テンソル（symmetric tensor）</b>といい、その全体を <InlineMath math="S^k(V)" /> と書く（<InlineMath math="\mathrm{Sym}^k(V)" /> とも書く）。また線形写像</p>
                <BlockMath math="\mathrm{Sym}(T) = \frac{1}{k!} \sum_{\sigma \in S_k} \sigma \cdot T" />
                <p>を<b>対称化作用素（symmetrizer）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (対称化の計算)">
                <p><InlineMath math="k = 2" /> では <InlineMath math="S_2 = \{\mathrm{id}, \tau\}" />（<InlineMath math="\tau = (1\ 2)" />）なので</p>
                <BlockMath math="\mathrm{Sym}(e_1 \otimes e_2) = \frac{1}{2}(e_1 \otimes e_2 + e_2 \otimes e_1)" />
                <p>であり、<InlineMath math="\mathrm{Sym}(e_1 \otimes e_1) = e_1 \otimes e_1" /> である。<InlineMath math="\displaystyle T = \sum_{i, j} T^{ij} e_i \otimes e_j" /> について <InlineMath math="\displaystyle \tau \cdot T = \sum_{i, j} T^{ij} e_j \otimes e_i" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="T^{ji}" /> なので、<InlineMath math="T" /> が対称であることは成分の行列 <InlineMath math="(T^{ij})" /> が対称行列であることと同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                対称化作用素は、名前のとおり対称テンソルを作り、すでに対称なテンソルは変えません。つまり <InlineMath math="S^k(V)" /> への射影です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (対称化は射影)">
                <p>(1) 任意の <InlineMath math="T \in V^{\otimes k}" /> について <InlineMath math="\mathrm{Sym}(T) \in S^k(V)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="T \in S^k(V)" /> ならば <InlineMath math="\mathrm{Sym}(T) = T" /> である。</p>
                <p className="mt-2">特に <InlineMath math="\mathrm{Sym}" /> の像は <InlineMath math="S^k(V)" /> であり、</p>
                <BlockMath math="\mathrm{Sym} \circ \mathrm{Sym} = \mathrm{Sym}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\tau \in S_k" /> について、Proposition 3.3-1 より</p>
                <BlockMath math="\tau \cdot \mathrm{Sym}(T) = \frac{1}{k!} \sum_{\sigma} (\tau\sigma) \cdot T = \mathrm{Sym}(T)" />
                <p>である。最後の等号は、<InlineMath math="\sigma \mapsto \tau\sigma" /> が <InlineMath math="S_k" /> の全単射なので、和の順序を並べ替えただけであることによる。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma \cdot T = T" /> なので <InlineMath math="\displaystyle \mathrm{Sym}(T) = \frac{1}{k!} \cdot k!\, T = T" /> である。</p>
                <p className="mt-2">(1) より像は <InlineMath math="S^k(V)" /> に含まれ、(2) より <InlineMath math="S^k(V)" /> の元はすべて像に入るので、像は <InlineMath math="S^k(V)" /> である。(1) と (2) から <InlineMath math="\mathrm{Sym}(\mathrm{Sym}(T)) = \mathrm{Sym}(T)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交代テンソルと交代化</h2>

            <p className="leading-relaxed">
                並べ替えると置換の符号倍になるテンソルを考えます。置換の符号 <InlineMath math="\mathrm{sgn}(\sigma) \in \{1, -1\}" /> は 2-8 群論I の Definition 7.1-2 で定義したもので、<InlineMath math="\mathrm{sgn}(\sigma\tau) = \mathrm{sgn}(\sigma)\,\mathrm{sgn}(\tau)" />（2-8 群論I の Theorem 7.1-2）を満たし、互換の符号は <InlineMath math="-1" /> です。
            </p>

            <ContentBox type="definition" title="Definition 3.3-3 (交代テンソルと交代化作用素)">
                <p><InlineMath math="T \in V^{\otimes k}" /> が、すべての <InlineMath math="\sigma \in S_k" /> について</p>
                <BlockMath math="\sigma \cdot T = \mathrm{sgn}(\sigma)\, T" />
                <p>を満たすとき、<InlineMath math="T" /> を<b>交代テンソル（alternating tensor）</b>または<b>反対称テンソル（antisymmetric tensor）</b>といい、その全体を <InlineMath math="A^k(V)" /> と書く。また線形写像</p>
                <BlockMath math="\mathrm{Alt}(T) = \frac{1}{k!} \sum_{\sigma \in S_k} \mathrm{sgn}(\sigma)\, \sigma \cdot T" />
                <p>を<b>交代化作用素（alternator）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (交代化の計算)">
                <p><InlineMath math="k = 2" /> では</p>
                <BlockMath math="\mathrm{Alt}(e_1 \otimes e_2) = \frac{1}{2}(e_1 \otimes e_2 - e_2 \otimes e_1)" />
                <p>であり、<InlineMath math="\mathrm{Alt}(v \otimes v) = \frac{1}{2}(v \otimes v - v \otimes v) = 0" /> である。Example 3.3-2 と同様に、<InlineMath math="2" /> 階のテンソル <InlineMath math="T" /> が交代的であることは、成分の行列が <InlineMath math="T^{ji} = -T^{ij}" /> を満たす交代行列であることと同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                交代化作用素も射影であり、さらに同じベクトルを <InlineMath math="2" /> 回含む純粋テンソルを <InlineMath math="0" /> に送るという重要な性質をもちます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-3 (交代化は射影)">
                <p>(1) 任意の <InlineMath math="T" /> について <InlineMath math="\mathrm{Alt}(T) \in A^k(V)" /> であり、<InlineMath math="T \in A^k(V)" /> ならば <InlineMath math="\mathrm{Alt}(T) = T" /> である。特に</p>
                <BlockMath math="\mathrm{Alt} \circ \mathrm{Alt} = \mathrm{Alt}" />
                <p>であり、<InlineMath math="\mathrm{Alt}" /> の像は <InlineMath math="A^k(V)" /> である。</p>
                <p className="mt-2">(2) ある <InlineMath math="i \neq j" /> で <InlineMath math="v_i = v_j" /> ならば</p>
                <BlockMath math="\mathrm{Alt}(v_1 \otimes \cdots \otimes v_k) = 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\tau \in S_k" /> について、<InlineMath math="\mathrm{sgn}(\tau)^2 = 1" /> と符号の乗法性から <InlineMath math="\mathrm{sgn}(\sigma) = \mathrm{sgn}(\tau)\,\mathrm{sgn}(\tau\sigma)" /> なので</p>
                <BlockMath math="\begin{aligned} \tau \cdot \mathrm{Alt}(T) &= \frac{1}{k!} \sum_{\sigma} \mathrm{sgn}(\sigma)\, (\tau\sigma) \cdot T \\ &= \mathrm{sgn}(\tau) \frac{1}{k!} \sum_{\sigma} \mathrm{sgn}(\tau\sigma)\, (\tau\sigma) \cdot T \\ &= \mathrm{sgn}(\tau)\, \mathrm{Alt}(T) \end{aligned}" />
                <p>である（<InlineMath math="\sigma \mapsto \tau\sigma" /> は全単射）。<InlineMath math="T \in A^k(V)" /> なら <InlineMath math="\mathrm{sgn}(\sigma)\, \sigma \cdot T = \mathrm{sgn}(\sigma)^2 T = T" /> なので <InlineMath math="\mathrm{Alt}(T) = T" /> である。残りは Proposition 3.3-2 と同じ議論である。</p>
                <p className="mt-2">(2) <InlineMath math="x = v_1 \otimes \cdots \otimes v_k" />、<InlineMath math="\tau = (i\ j)" /> とすると、<InlineMath math="v_i = v_j" /> より <InlineMath math="\tau \cdot x = x" /> である。<InlineMath math="\sigma \mapsto \sigma\tau" /> も全単射で <InlineMath math="\mathrm{sgn}(\sigma\tau) = -\mathrm{sgn}(\sigma)" /> なので</p>
                <BlockMath math="\begin{aligned} \mathrm{Alt}(x) &= \mathrm{Alt}(\tau \cdot x) = \frac{1}{k!} \sum_{\sigma} \mathrm{sgn}(\sigma)\, (\sigma\tau) \cdot x \\ &= -\frac{1}{k!} \sum_{\sigma} \mathrm{sgn}(\sigma\tau)\, (\sigma\tau) \cdot x = -\mathrm{Alt}(x) \end{aligned}" />
                <p>となる。よって <InlineMath math="2\,\mathrm{Alt}(x) = 0" /> であり、標数が <InlineMath math="0" /> なので <InlineMath math="\mathrm{Alt}(x) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元と分解</h2>

            <p className="leading-relaxed">
                <InlineMath math="S^k(V)" /> と <InlineMath math="A^k(V)" /> の次元を求めます。添字の組 <InlineMath math="I = (i_1, \ldots, i_k)" /> に対し <InlineMath math="e_I = e_{i_1} \otimes \cdots \otimes e_{i_k}" /> と書くと、<InlineMath math="\sigma \cdot e_I" /> は添字を並べ替えた基底テンソルです。したがって対称化・交代化は「添字の並べ替えで移り合う基底テンソル」をひとまとめにする操作です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (対称テンソル・交代テンソルの次元)">
                <p><InlineMath math="\dim V = n" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{Sym}(e_{i_1} \otimes \cdots \otimes e_{i_k})" />（<InlineMath math="1 \leq i_1 \leq \cdots \leq i_k \leq n" />）は <InlineMath math="S^k(V)" /> の基底であり、</p>
                <BlockMath math="\dim S^k(V) = \binom{n + k - 1}{k}" />
                <p>である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Alt}(e_{i_1} \otimes \cdots \otimes e_{i_k})" />（<InlineMath math="1 \leq i_1 < \cdots < i_k \leq n" />）は <InlineMath math="A^k(V)" /> の基底であり、</p>
                <BlockMath math="\dim A^k(V) = \binom{n}{k}" />
                <p>である。特に <InlineMath math="k > n" /> なら <InlineMath math="A^k(V) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>添字の組全体を、並べ替えで移り合うものどうしの類（<InlineMath math="S_k" /> の軌道）に分ける。各類には、添字を小さい順に並べた代表 <InlineMath math="i_1 \leq \cdots \leq i_k" /> がただ一つある。</p>
                <p className="mt-2">(1) 生成性：<InlineMath math="S^k(V) = \mathrm{Im}\,\mathrm{Sym}" />（Proposition 3.3-2）であり、<InlineMath math="\displaystyle \mathrm{Sym}\Bigl(\sum_I c_I e_I\Bigr) = \sum_I c_I\, \mathrm{Sym}(e_I)" /> である。<InlineMath math="\mathrm{Sym}(\sigma \cdot e_I) = \mathrm{Sym}(e_I)" />（Proposition 3.3-2 の証明と同じ計算）なので、<InlineMath math="\mathrm{Sym}(e_I)" /> は代表の <InlineMath math="I" /> だけで尽きる。一次独立性：<InlineMath math="\mathrm{Sym}(e_I)" /> は <InlineMath math="I" /> の類に属する基底テンソルの、正の係数による一次結合である。類が異なれば現れる基底テンソルが重ならず、各 <InlineMath math="\mathrm{Sym}(e_I)" /> は <InlineMath math="0" /> でない（標数 <InlineMath math="0" />）ので、一次独立である。個数は <InlineMath math="n" /> 種類から重複を許して <InlineMath math="k" /> 個選ぶ組合せの数 <InlineMath math="\binom{n + k - 1}{k}" /> である。</p>
                <p className="mt-2">(2) 同様に <InlineMath math="\mathrm{Alt}(\sigma \cdot e_I) = \mathrm{sgn}(\sigma)\, \mathrm{Alt}(e_I)" /> なので、<InlineMath math="A^k(V)" /> は代表 <InlineMath math="I" /> の <InlineMath math="\mathrm{Alt}(e_I)" /> で張られる。<InlineMath math="I" /> に同じ添字が含まれれば Proposition 3.3-3 (2) より <InlineMath math="\mathrm{Alt}(e_I) = 0" /> なので、狭義単調増加な <InlineMath math="I" /> だけで張られる。そのような <InlineMath math="I" /> では添字が相異なるので、<InlineMath math="\sigma \cdot e_I" />（<InlineMath math="\sigma \in S_k" />）は相異なる <InlineMath math="k!" /> 個の基底テンソルであり、<InlineMath math="\mathrm{Alt}(e_I)" /> はそれらの係数 <InlineMath math="\pm 1/k!" /> の一次結合で <InlineMath math="0" /> でない。類が異なれば重ならないので一次独立である。個数は <InlineMath math="n" /> 個から <InlineMath math="k" /> 個を選ぶ組合せの数 <InlineMath math="\binom{n}{k}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="k = 2" /> では、<InlineMath math="\binom{n + 1}{2} + \binom{n}{2} = n^2" /> となり、次元がちょうど <InlineMath math="V \otimes V" /> の次元に一致します。実際、<InlineMath math="2" /> 階テンソルは対称部分と交代部分にただ一通りに分解されます。
            </p>

            <ContentBox type="example" title="Example 3.3-4 (2 階テンソルの分解)">
                <p><InlineMath math="k = 2" /> では <InlineMath math="\mathrm{Sym} = \frac{1}{2}(\mathrm{id} + \tau)" />、<InlineMath math="\mathrm{Alt} = \frac{1}{2}(\mathrm{id} - \tau)" /> なので、任意の <InlineMath math="T" /> について <InlineMath math="T = \mathrm{Sym}(T) + \mathrm{Alt}(T)" /> である。また <InlineMath math="T \in S^2(V) \cap A^2(V)" /> なら <InlineMath math="T = \tau \cdot T = -T" /> で <InlineMath math="T = 0" /> となる。よって</p>
                <BlockMath math="V \otimes V = S^2(V) \oplus A^2(V)" />
                <p>であり、次元は <InlineMath math="\frac{n(n + 1)}{2} + \frac{n(n - 1)}{2} = n^2" /> と合っている。成分の行列でいえば、正方行列を対称行列と交代行列の和に分解することにあたる。たとえば</p>
                <BlockMath math="\begin{pmatrix} 1 & 2 \\ 4 & 3 \end{pmatrix} = \begin{pmatrix} 1 & 3 \\ 3 & 3 \end{pmatrix} + \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />
                <p>で、右辺の第 1 項は <InlineMath math="\frac{1}{2}(T + T^{\mathsf{T}})" />、第 2 項は <InlineMath math="\frac{1}{2}(T - T^{\mathsf{T}})" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-5 (3 階では分解しない)">
                <p><InlineMath math="n = 2" />、<InlineMath math="k = 3" /> とすると、Theorem 3.3-1 より</p>
                <BlockMath math="\begin{aligned} \dim S^3(V) &= \binom{4}{3} = 4, \\ \dim A^3(V) &= \binom{2}{3} = 0 \end{aligned}" />
                <p>であるが、<InlineMath math="\dim V^{\otimes 3} = 2^3 = 8" /> である。<InlineMath math="4 + 0 < 8" /> なので、<InlineMath math="V^{\otimes 3} \neq S^3(V) \oplus A^3(V)" /> である。たとえば <InlineMath math="e_1 \otimes e_1 \otimes e_2 - e_1 \otimes e_2 \otimes e_1" /> は <InlineMath math="\mathrm{Sym}" /> で <InlineMath math="0" /> に送られ、交代テンソルでもない（<InlineMath math="A^3(V) = 0" />）ので、対称部分と交代部分の和には書けない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では一貫して標数 <InlineMath math="0" /> を仮定しました。その理由と、仮定を外したときの扱いを補足します。
            </p>

            <ContentBox type="remark" title="標数の仮定と外積代数への橋渡し">
                <p>対称化・交代化では <InlineMath math="k!" /> で割るので、標数 <InlineMath math="p > 0" /> の体で <InlineMath math="k \geq p" /> のときは定義できません。また Proposition 3.3-3 (2) の証明では <InlineMath math="2\,\mathrm{Alt}(x) = 0" /> から <InlineMath math="\mathrm{Alt}(x) = 0" /> を導きましたが、標数 <InlineMath math="2" /> ではこれが成り立ちません。そこで Chapter 4 では、交代性を「同じベクトルを <InlineMath math="2" /> 回含むテンソルを <InlineMath math="0" /> とみなす」商空間として定義し、どんな体でも使える外積代数を作ります。標数 <InlineMath math="0" /> では、その外積代数が交代テンソルの空間 <InlineMath math="A^k(V)" /> と同型になります（§4.2 備考）。<InlineMath math="V^{\otimes k}" /> を <InlineMath math="S^k(V)" />、<InlineMath math="A^k(V)" /> 以外の部分まで含めて分解する問題は、表現論のシューア＝ワイル双対性で扱われます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「対称テンソルと交代テンソル」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第4章では「外積代数（Exterior Algebra）」を学びます。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対称群 <InlineMath math="S_k" /> は <InlineMath math="\sigma \cdot (v_1 \otimes \cdots \otimes v_k) = v_{\sigma^{-1}(1)} \otimes \cdots \otimes v_{\sigma^{-1}(k)}" /> で <InlineMath math="V^{\otimes k}" /> に作用し、<InlineMath math="\sigma \cdot (\tau \cdot T) = (\sigma\tau) \cdot T" />。</li>
                    <li>標数 <InlineMath math="0" /> で、対称化 <InlineMath math="\mathrm{Sym}" /> と交代化 <InlineMath math="\mathrm{Alt}" /> はそれぞれ対称テンソル <InlineMath math="S^k(V)" />、交代テンソル <InlineMath math="A^k(V)" /> への射影である。</li>
                    <li>同じベクトルを <InlineMath math="2" /> 回含む純粋テンソルは <InlineMath math="\mathrm{Alt}" /> で <InlineMath math="0" /> になる。</li>
                    <li><InlineMath math="\dim S^k(V) = \binom{n + k - 1}{k}" />、<InlineMath math="\dim A^k(V) = \binom{n}{k}" />。<InlineMath math="V \otimes V = S^2(V) \oplus A^2(V)" /> だが、<InlineMath math="k \geq 3" /> では一般に分解しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
