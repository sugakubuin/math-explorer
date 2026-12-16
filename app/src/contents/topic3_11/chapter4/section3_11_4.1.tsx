import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WedgeProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                テンソル積が多重線形写像を線形化する空間だったように、「交代的な」多重線形写像を線形化する空間を作ります。それが <InlineMath math="k" /> 次外積空間 <InlineMath math="\Lambda^k V" /> で、その元を作る積がウェッジ積 <InlineMath math="\wedge" /> です。§3.3 では交代化作用素 <InlineMath math="\mathrm{Alt}" /> を使いましたが、ここでは <InlineMath math="k!" /> で割る必要のない商空間による定義を採用するので、<InlineMath math="K" /> は任意の体でかまいません。ウェッジ積は、向き付きの面積・体積を代数的に表す道具であり、Chapter 4 の残りと Chapter 5 の基礎になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交代多重線形写像</h2>

            <p className="leading-relaxed">
                行列式は、<InlineMath math="2" /> つの列が等しければ <InlineMath math="0" /> になります（1-1 線形代数学I §4.5）。この性質を一般の多重線形写像の言葉で述べます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (交代多重線形写像)">
                <p><InlineMath math="k" /> 重線形写像 <InlineMath math="f : V^k = V \times \cdots \times V \to U" /> が、</p>
                <BlockMath math="v_i = v_j \ (i \neq j) \implies f(v_1, \ldots, v_k) = 0" />
                <p>を満たすとき、<InlineMath math="f" /> は<b>交代的（alternating）</b>である、または<b>交代多重線形写像（alternating multilinear map）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (交代写像の例)">
                <p>(1) <InlineMath math="K^n" /> の <InlineMath math="n" /> 個の列ベクトルに行列式を対応させる写像 <InlineMath math="(a_1, \ldots, a_n) \mapsto \det(a_1, \ldots, a_n)" /> は交代 <InlineMath math="n" /> 重線形形式である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}^3" /> のクロス積は交代的な双線形写像である。実際 <InlineMath math="v \times v = (v_2 v_3 - v_3 v_2, v_3 v_1 - v_1 v_3, v_1 v_2 - v_2 v_1) = 0" /> である。</p>
                <p className="mt-2">(3) 内積 <InlineMath math="\langle v, w \rangle" /> は交代的ではない。<InlineMath math="v \neq 0" /> なら <InlineMath math="\langle v, v \rangle > 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「等しい <InlineMath math="2" /> 変数で <InlineMath math="0" />」という条件から、変数の入れ替えで符号が変わることが導かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (交代写像の性質)">
                <p><InlineMath math="f" /> を交代 <InlineMath math="k" /> 重線形写像とする。</p>
                <p className="mt-2">(1) <InlineMath math="2" /> つの変数を入れ替えると、値の符号が変わる。</p>
                <p className="mt-2">(2) 任意の <InlineMath math="\sigma \in S_k" /> について</p>
                <BlockMath math="f(v_{\sigma(1)}, \ldots, v_{\sigma(k)}) = \mathrm{sgn}(\sigma)\, f(v_1, \ldots, v_k)" />
                <p>が成り立つ。</p>
                <p className="mt-2">(3) <InlineMath math="v_1, \ldots, v_k" /> が一次従属ならば <InlineMath math="f(v_1, \ldots, v_k) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 第 <InlineMath math="i" /> 変数と第 <InlineMath math="j" /> 変数（<InlineMath math="i < j" />）以外を固定して省略し、<InlineMath math="f(x, y)" /> と書く。交代性と双線形性より</p>
                <BlockMath math="\begin{aligned} 0 &= f(v + w, v + w) \\ &= f(v, v) + f(v, w) + f(w, v) + f(w, w) \\ &= f(v, w) + f(w, v) \end{aligned}" />
                <p>なので <InlineMath math="f(w, v) = -f(v, w)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\rho \in S_k" /> と互換 <InlineMath math="\tau = (a\ b)" /> について、組 <InlineMath math="(v_{\rho\tau(1)}, \ldots, v_{\rho\tau(k)})" /> は組 <InlineMath math="(v_{\rho(1)}, \ldots, v_{\rho(k)})" /> の第 <InlineMath math="a" /> 成分と第 <InlineMath math="b" /> 成分を入れ替えたものなので、(1) より値は <InlineMath math="-1" /> 倍になる。<InlineMath math="\sigma" /> を互換の積 <InlineMath math="\sigma = \tau_1 \cdots \tau_m" /> に書き（2-8 群論I の Proposition 7.1-3）、右から順に互換を付け加えていくと、値は <InlineMath math="(-1)^m = \mathrm{sgn}(\sigma)" /> 倍になる。</p>
                <p className="mt-2">(3) 一次従属なら、ある <InlineMath math="v_l" /> が他の一次結合 <InlineMath math="\displaystyle v_l = \sum_{i \neq l} a_i v_i" /> で書ける。第 <InlineMath math="l" /> 変数について線形性で展開すると</p>
                <BlockMath math="f(v_1, \ldots, v_l, \ldots, v_k) = \sum_{i \neq l} a_i\, f(v_1, \ldots, \underset{l}{v_i}, \ldots, v_k)" />
                <p>となる。右辺の各項は第 <InlineMath math="i" /> 変数と第 <InlineMath math="l" /> 変数がともに <InlineMath math="v_i" /> なので <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="k" /> 次外積空間とウェッジ積</h2>

            <p className="leading-relaxed">
                交代写像が <InlineMath math="0" /> に送るテンソルを、最初から <InlineMath math="0" /> とみなしてしまう商空間を作ります。§2.3 のテンソル積の構成と同じ発想です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (k 次外積空間とウェッジ積)">
                <p><InlineMath math="k \geq 2" /> のとき、<InlineMath math="V^{\otimes k}" /> の中で、ある <InlineMath math="i \neq j" /> について <InlineMath math="v_i = v_j" /> となる純粋テンソル <InlineMath math="v_1 \otimes \cdots \otimes v_k" /> 全体で張られる部分空間を <InlineMath math="I^k" /> とし、商空間</p>
                <BlockMath math="\Lambda^k V = V^{\otimes k} / I^k" />
                <p>を <InlineMath math="V" /> の<b><InlineMath math="k" /> 次外積空間（<InlineMath math="k" />-th exterior power）</b>という。<InlineMath math="\displaystyle \bigwedge^k V" />、<InlineMath math="\Lambda^k(V)" /> とも書く。<InlineMath math="v_1 \otimes \cdots \otimes v_k" /> の剰余類を</p>
                <BlockMath math="v_1 \wedge \cdots \wedge v_k" />
                <p>と書き、<InlineMath math="v_1, \ldots, v_k" /> の<b>ウェッジ積（wedge product）</b>または<b>外積（exterior product）</b>という。<InlineMath math="\Lambda^0 V = K" />、<InlineMath math="\Lambda^1 V = V" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (ウェッジ積の計算)">
                <p><InlineMath math="\Lambda^2 \mathbb{R}^3" /> で <InlineMath math="(e_1 + 2e_2) \wedge (3e_1 - e_3)" /> を計算する。後の Proposition 4.1-2 で示す多重線形性・<InlineMath math="v \wedge v = 0" />・<InlineMath math="v \wedge w = -w \wedge v" /> を使って展開すると</p>
                <BlockMath math="\begin{aligned} &(e_1 + 2e_2) \wedge (3e_1 - e_3) \\ &\quad = 3e_1 \wedge e_1 - e_1 \wedge e_3 + 6e_2 \wedge e_1 - 2e_2 \wedge e_3 \\ &\quad = -6e_1 \wedge e_2 - e_1 \wedge e_3 - 2e_2 \wedge e_3 \end{aligned}" />
                <p>となる。<InlineMath math="e_1 \wedge e_1 = 0" /> と <InlineMath math="e_2 \wedge e_1 = -e_1 \wedge e_2" /> を使い、各項を添字が増加する形にそろえた。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 4.1-2 で使った計算規則を確認します。どれも、<InlineMath math="I^k" /> の定義と Proposition 4.1-1 から従います。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (ウェッジ積の基本性質)">
                <p>(1) 写像 <InlineMath math="(v_1, \ldots, v_k) \mapsto v_1 \wedge \cdots \wedge v_k" /> は交代 <InlineMath math="k" /> 重線形写像 <InlineMath math="V^k \to \Lambda^k V" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="v \wedge w = -w \wedge v" /> であり、一般に <InlineMath math="\sigma \in S_k" /> について</p>
                <BlockMath math="v_{\sigma(1)} \wedge \cdots \wedge v_{\sigma(k)} = \mathrm{sgn}(\sigma)\, v_1 \wedge \cdots \wedge v_k" />
                <p>が成り立つ。</p>
                <p className="mt-2">(3) <InlineMath math="v_1, \ldots, v_k" /> が一次従属ならば <InlineMath math="v_1 \wedge \cdots \wedge v_k = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 写像 <InlineMath math="(v_1, \ldots, v_k) \mapsto v_1 \otimes \cdots \otimes v_k" /> は多重線形で、商空間への射影 <InlineMath math="V^{\otimes k} \to \Lambda^k V" /> は線形なので、その合成は多重線形である。<InlineMath math="v_i = v_j" />（<InlineMath math="i \neq j" />）なら <InlineMath math="v_1 \otimes \cdots \otimes v_k \in I^k" /> なので、剰余類は <InlineMath math="0" /> である。よって交代的である。</p>
                <p className="mt-2">(2)、(3) は (1) と Proposition 4.1-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外積空間の普遍性</h2>

            <p className="leading-relaxed">
                <InlineMath math="\Lambda^k V" /> は、交代多重線形写像に対して、テンソル積と同じ形の普遍性をもちます。これが外積空間を使う最大の理由です。交代写像に関する問題は、すべて <InlineMath math="\Lambda^k V" /> 上の線形写像の問題に帰着できます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (外積空間の普遍性)">
                <p>交代 <InlineMath math="k" /> 重線形写像 <InlineMath math="f : V^k \to U" /> に対し、</p>
                <BlockMath math="\tilde{f}(v_1 \wedge \cdots \wedge v_k) = f(v_1, \ldots, v_k)" />
                <p>を満たす線形写像 <InlineMath math="\tilde{f} : \Lambda^k V \to U" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：<InlineMath math="f" /> は多重線形なので、テンソル積の普遍性（Definition 2.2-2）から <InlineMath math="F(v_1 \otimes \cdots \otimes v_k) = f(v_1, \ldots, v_k)" /> を満たす線形写像 <InlineMath math="F : V^{\otimes k} \to U" /> がある。<InlineMath math="f" /> は交代的なので、<InlineMath math="F" /> は <InlineMath math="I^k" /> の生成元をすべて <InlineMath math="0" /> に送り、<InlineMath math="I^k \subset \ker F" /> である。したがって <InlineMath math="\tilde{f}(x + I^k) = F(x)" /> は代表元の取り方によらずに定まる線形写像であり（Theorem 2.3-1 の証明と同じ議論）、<InlineMath math="\tilde{f}(v_1 \wedge \cdots \wedge v_k) = F(v_1 \otimes \cdots \otimes v_k) = f(v_1, \ldots, v_k)" /> を満たす。</p>
                <p className="mt-2">一意性：純粋テンソルは <InlineMath math="V^{\otimes k}" /> を張るので、その像であるウェッジ積 <InlineMath math="v_1 \wedge \cdots \wedge v_k" /> 全体は <InlineMath math="\Lambda^k V" /> を張る。<InlineMath math="\tilde{f}" /> はそこでの値が決まっているので一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                クロス積を例にとると、普遍性によって <InlineMath math="\Lambda^2 \mathbb{R}^3" /> と <InlineMath math="\mathbb{R}^3" /> の関係が見えてきます。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (クロス積と普遍性)">
                <p>クロス積は交代双線形写像（Example 4.1-1）なので、Theorem 4.1-1 から線形写像 <InlineMath math="c : \Lambda^2 \mathbb{R}^3 \to \mathbb{R}^3" />、<InlineMath math="c(v \wedge w) = v \times w" /> が得られる。基底では</p>
                <BlockMath math="\begin{aligned} c(e_1 \wedge e_2) &= e_3, \\ c(e_2 \wedge e_3) &= e_1, \\ c(e_1 \wedge e_3) &= -e_2 \end{aligned}" />
                <p>である。Example 4.1-2 の元に <InlineMath math="c" /> を施すと</p>
                <BlockMath math="\begin{aligned} &c(-6e_1 \wedge e_2 - e_1 \wedge e_3 - 2e_2 \wedge e_3) \\ &\quad = -6e_3 + e_2 - 2e_1 = (-2, 1, -6) \end{aligned}" />
                <p>となる。一方、直接計算すると <InlineMath math="(1, 2, 0) \times (3, 0, -1) = (-2, 1, -6)" /> であり、一致する。§4.2 で見るように <InlineMath math="\dim \Lambda^2 \mathbb{R}^3 = 3" /> で、<InlineMath math="c" /> は基底を基底に移すので同型である。<InlineMath math="3" /> 次元でだけクロス積がベクトルとして定義できるのは、<InlineMath math="\dim \Lambda^2 \mathbb{R}^n = n(n - 1)/2" /> が <InlineMath math="n = 3" /> で <InlineMath math="n" /> に一致するからである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ウェッジ積がどのような幾何学的対象を表しているかを、歴史とともに補足します。
            </p>

            <ContentBox type="remark" title="ウェッジ積の幾何的意味">
                <p><InlineMath math="v \wedge w" /> は、<InlineMath math="v, w" /> が張る平行四辺形に「向き」をつけたものと考えられます。<InlineMath math="v \wedge w = -w \wedge v" /> は向きを逆にすると符号が変わること、<InlineMath math="v \wedge v = 0" /> はつぶれた平行四辺形の面積が <InlineMath math="0" /> であることに対応します。<InlineMath math="v_1 \wedge \cdots \wedge v_k" /> は <InlineMath math="k" /> 個のベクトルが張る向き付き平行体で、§4.3 と Chapter 5 で行列式や体積と結びつきます。この代数は、グラスマンが 1844 年の著書『広延論（Die lineale Ausdehnungslehre）』で導入したもので、外積代数はグラスマン代数とも呼ばれます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「外積（ウェッジ積）」の内容を、次にまとめます。続く §4.2 では「外積代数<InlineMath math="\wedge(V)" />」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>交代多重線形写像は、<InlineMath math="2" /> つの変数が等しければ <InlineMath math="0" /> になる多重線形写像で、変数の置換で <InlineMath math="\mathrm{sgn}(\sigma)" /> 倍になり、一次従属な変数で <InlineMath math="0" /> になる。</li>
                    <li><InlineMath math="\Lambda^k V = V^{\otimes k}/I^k" /> は等しい因子を含む純粋テンソルを <InlineMath math="0" /> とみなした商空間で、<InlineMath math="v_1 \otimes \cdots \otimes v_k" /> の類がウェッジ積 <InlineMath math="v_1 \wedge \cdots \wedge v_k" /> である。</li>
                    <li><InlineMath math="v \wedge w = -w \wedge v" />、<InlineMath math="v \wedge v = 0" />、一次従属なら <InlineMath math="v_1 \wedge \cdots \wedge v_k = 0" />。</li>
                    <li>普遍性：交代 <InlineMath math="k" /> 重線形写像は <InlineMath math="\Lambda^k V" /> 上の線形写像と一対一に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
