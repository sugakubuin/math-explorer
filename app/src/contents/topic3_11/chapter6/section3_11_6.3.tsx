import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionContraction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §2.4 では <InlineMath math="V^* \otimes V" /> の縮約を、§6.2 ではそれを使ったトレースを扱いました。この節では、一般の <InlineMath math="(p, q)" /> 型テンソルについて、反変因子を一つと共変因子を一つ選んでペアリングする縮約を定義します。縮約は、写像の作用・合成・トレース・内積といった操作をすべて一つの形にまとめる操作で、成分では「上下に同じ添字を入れて和をとる」ことにあたります。以下 <InlineMath math="V" /> は <InlineMath math="n" /> 次元とし、<InlineMath math="T^p_q(V)" /> は Definition 3.1-1 の <InlineMath math="(p, q)" /> 型テンソルの空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約の定義と成分表示</h2>

            <p className="leading-relaxed">
                純粋テンソル <InlineMath math="v_1 \otimes \cdots \otimes v_p \otimes \varphi^1 \otimes \cdots \otimes \varphi^q" /> から、<InlineMath math="v_a" /> と <InlineMath math="\varphi^b" /> を取り出してペアリング <InlineMath math="\varphi^b(v_a)" /> を計算し、残りの因子はそのまま並べます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (縮約)">
                <p><InlineMath math="p, q \geq 1" />、<InlineMath math="1 \leq a \leq p" />、<InlineMath math="1 \leq b \leq q" /> とする。</p>
                <BlockMath math="\begin{aligned} &C^a_b(v_1 \otimes \cdots \otimes v_p \otimes \varphi^1 \otimes \cdots \otimes \varphi^q) \\ &\quad = \varphi^b(v_a)\; v_1 \otimes \cdots \widehat{v_a} \cdots \otimes v_p \\ &\qquad \otimes \varphi^1 \otimes \cdots \widehat{\varphi^b} \cdots \otimes \varphi^q \end{aligned}" />
                <p>を満たす線形写像 <InlineMath math="C^a_b : T^p_q(V) \to T^{p - 1}_{q - 1}(V)" /> を、第 <InlineMath math="a" /> 反変因子と第 <InlineMath math="b" /> 共変因子に関する<b>縮約（contraction）</b>という。ここで <InlineMath math="\widehat{\ }" /> はその因子を除くことを表す。右辺は <InlineMath math="(v_1, \ldots, v_p, \varphi^1, \ldots, \varphi^q)" /> について多重線形なので、多重テンソル積の普遍性（Definition 2.2-2）により <InlineMath math="C^a_b" /> がただ一つ定まる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.3-1 (<InlineMath math="(1, 1)" /> 型の縮約とトレース)</span>}>
                <p><InlineMath math="p = q = 1" /> では <InlineMath math="C^1_1(v \otimes \varphi) = \varphi(v)" /> であり、Corollary 6.1-1 の同一視のもとで <InlineMath math="C^1_1" /> はトレースにほかならない。例えば <InlineMath math="A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}" /> に対応する</p>
                <BlockMath math="\begin{aligned} A &= 3e_1 \otimes e^1 + e_1 \otimes e^2 \\ &\quad + e_2 \otimes e^1 + 2e_2 \otimes e^2 \end{aligned}" />
                <p>を縮約すると、<InlineMath math="e^j(e_i) = \delta^j_i" /> より <InlineMath math="C^1_1 A = 3 + 2 = 5 = \mathrm{tr}\, A" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                成分で見ると、縮約は「指定した上付き添字と下付き添字を同じ文字にして和をとる」操作です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (縮約の成分表示)">
                <p><InlineMath math="T \in T^p_q(V)" /> の成分を <InlineMath math="T^{i_1 \cdots i_p}{}_{j_1 \cdots j_q}" /> とすると、<InlineMath math="C^a_b T" /> の成分は</p>
                <BlockMath math="\sum_{k = 1}^{n} T^{i_1 \cdots \overset{a}{k} \cdots i_p}{}_{j_1 \cdots \underset{b}{k} \cdots j_q}" />
                <p>である。すなわち、第 <InlineMath math="a" /> 反変添字と第 <InlineMath math="b" /> 共変添字に同じ <InlineMath math="k" /> を入れて和をとり、残りの添字を <InlineMath math="C^a_b T" /> の添字とする。この値はどの基底で計算しても同じテンソルを与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> を基底テンソル <InlineMath math="e_{i_1} \otimes \cdots \otimes e_{i_p} \otimes e^{j_1} \otimes \cdots \otimes e^{j_q}" /> で展開し、線形性により各項に <InlineMath math="C^a_b" /> を施す。基底テンソルの像は、<InlineMath math="e^{j_b}(e_{i_a}) = \delta^{j_b}_{i_a}" /> を係数とする残りの因子の基底テンソルである。したがって <InlineMath math="i_a \neq j_b" /> の項は消え、<InlineMath math="i_a = j_b = k" /> の項だけが残り、残りの添字ごとに係数を集めると主張の和になる。<InlineMath math="C^a_b" /> は Definition 6.3-1 で基底を用いずに定義されているので、どの基底で成分の和を計算しても同じテンソルを表す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                反変因子が <InlineMath math="2" /> つ以上あると、どの因子を縮約するかで結果が変わります。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (縮約の位置による違い)">
                <p><InlineMath math="V = K^2" /> で</p>
                <BlockMath math="\begin{aligned} T &= e_1 \otimes e_1 \otimes e^1 + e_1 \otimes e_2 \otimes e^2 \\ &\quad + 2e_2 \otimes e_1 \otimes e^2 \in T^2_1(V) \end{aligned}" />
                <p>とする。第 <InlineMath math="1" /> 反変因子と縮約すると</p>
                <BlockMath math="\begin{aligned} C^1_1 T &= e^1(e_1)\, e_1 + e^2(e_1)\, e_2 + 2e^2(e_2)\, e_1 \\ &= e_1 + 0 + 2e_1 = 3e_1 \end{aligned}" />
                <p>であり、第 <InlineMath math="2" /> 反変因子と縮約すると</p>
                <BlockMath math="\begin{aligned} C^2_1 T &= e^1(e_1)\, e_1 + e^2(e_2)\, e_1 + 2e^2(e_1)\, e_2 \\ &= e_1 + e_1 + 0 = 2e_1 \end{aligned}" />
                <p>である。成分では <InlineMath math="T^{11}{}_1 = 1" />、<InlineMath math="T^{12}{}_2 = 1" />、<InlineMath math="T^{21}{}_2 = 2" /> で、<InlineMath math="\displaystyle (C^1_1 T)^i = \sum_k T^{ki}{}_k" />、<InlineMath math="\displaystyle (C^2_1 T)^i = \sum_k T^{ik}{}_k" /> と Proposition 6.3-1 の通りに計算できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約の応用</h2>

            <p className="leading-relaxed">
                テンソル積（Definition 3.1-2）と縮約を組み合わせると、線形代数の基本操作がすべて表せます。テンソル積では反変因子を前に、共変因子を後ろに並べることに注意します。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (写像の作用と合成)">
                <p>(1) <InlineMath math="f \in T^1_1(V)" />（成分 <InlineMath math="f^i{}_j" />）と <InlineMath math="v \in V" /> のテンソル積 <InlineMath math="f \otimes v \in T^2_1(V)" /> の成分は <InlineMath math="f^i{}_j v^k" />（反変添字 <InlineMath math="i, k" />、共変添字 <InlineMath math="j" />）である。第 <InlineMath math="2" /> 反変添字と共変添字を縮約すると</p>
                <BlockMath math="(C^2_1(f \otimes v))^i = \sum_k f^i{}_k v^k = (f(v))^i" />
                <p>となり、写像の作用 <InlineMath math="f(v)" /> が得られる。</p>
                <p className="mt-2">(2) <InlineMath math="f, g \in T^1_1(V)" /> のテンソル積 <InlineMath math="f \otimes g \in T^2_2(V)" /> の成分は <InlineMath math="f^i{}_k g^l{}_j" />（反変添字 <InlineMath math="i, l" />、共変添字 <InlineMath math="k, j" />）である。第 <InlineMath math="2" /> 反変添字 <InlineMath math="l" /> と第 <InlineMath math="1" /> 共変添字 <InlineMath math="k" /> を縮約すると</p>
                <BlockMath math="(C^2_1(f \otimes g))^i{}_j = \sum_k f^i{}_k g^k{}_j = (f \circ g)^i{}_j" />
                <p>となり、合成の行列成分（Proposition 6.1-2）が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-4 (添字の下げと内積)">
                <p>双線形形式 <InlineMath math="g \in T^0_2(V)" />（成分 <InlineMath math="g_{ij}" />）と <InlineMath math="v \in V" /> のテンソル積 <InlineMath math="g \otimes v \in T^1_2(V)" /> の成分は <InlineMath math="v^k g_{ij}" /> である。反変添字と第 <InlineMath math="1" /> 共変添字を縮約すると</p>
                <BlockMath math="(C^1_1(g \otimes v))_j = \sum_k g_{kj} v^k" />
                <p>となり、§2.4 の添字の下げ <InlineMath math="v^\flat = g(v, \cdot)" /> が得られる。<InlineMath math="g = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}" />、<InlineMath math="v = (1, 0)" /> では <InlineMath math="v^\flat" /> の成分は <InlineMath math="(g_{11}, g_{12}) = (2, 1)" /> である。さらに <InlineMath math="v^\flat \otimes v" /> を縮約すると</p>
                <BlockMath math="\sum_j (v^\flat)_j v^j = 2 \cdot 1 + 1 \cdot 0 = 2 = g(v, v)" />
                <p>となり、<InlineMath math="g" /> による <InlineMath math="v" /> の「長さの <InlineMath math="2" /> 乗」が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                すべての添字を縮約し尽くしてスカラーにしたものは、基底によらない量、すなわち不変量になります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (全縮約の不変性)">
                <p><InlineMath math="\varphi \in V^*" />、<InlineMath math="v \in V" />、<InlineMath math="A \in T^1_1(V)" /> から縮約で作られるスカラー</p>
                <BlockMath math="\varphi(v) = \sum_i \varphi_i v^i, \qquad \mathrm{tr}\, A = \sum_i A^i{}_i" />
                <BlockMath math="\varphi(Av) = \sum_{i, j} \varphi_i A^i{}_j v^j" />
                <p>は、右辺をどの基底の成分で計算しても同じ値になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>それぞれテンソル積と縮約で</p>
                <BlockMath math="\begin{aligned} \varphi(v) &= C^1_1(v \otimes \varphi), \\ \mathrm{tr}\, A &= C^1_1 A, \\ \varphi(Av) &= C^1_1\bigl(C^2_1(A \otimes v) \otimes \varphi\bigr) \end{aligned}" />
                <p>と書ける（第 <InlineMath math="3" /> 式は Example 6.3-3 (1) で <InlineMath math="Av" /> を作ってから <InlineMath math="\varphi" /> と縮約する）。テンソル積と縮約はどちらも基底を用いずに定義されているので、左辺は基底によらない。右辺の成分表示は、Proposition 6.3-1 を繰り返し適用して得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                不変量であることを、具体的な基底変換で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-5 (不変量の検算)">
                <p><InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="\varphi = e^1 + 2e^2" />（成分 <InlineMath math="(1, 2)" />）、<InlineMath math="A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}" />、<InlineMath math="v = (1, 1)" /> とする。<InlineMath math="Av = (4, 3)" /> なので</p>
                <BlockMath math="\varphi(Av) = 1 \cdot 4 + 2 \cdot 3 = 10" />
                <p>である。新しい基底 <InlineMath math="e'_1 = e_1 + e_2" />、<InlineMath math="e'_2 = e_1 - e_2" />（<InlineMath math="P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" />）での成分は、Theorem 3.1-1 より</p>
                <BlockMath math="\begin{aligned} v' &= P^{-1} v = (1, 0), \\ \varphi' &= \varphi P = (3, -1), \\ A' &= P^{-1}AP = \tfrac{1}{2}\begin{pmatrix} 7 & 1 \\ 1 & 3 \end{pmatrix} \end{aligned}" />
                <p>である（<InlineMath math="A'" /> は Example 6.2-2）。<InlineMath math="A'v' = \tfrac{1}{2}(7, 1)" /> なので</p>
                <BlockMath math="\varphi'(A'v') = \tfrac{1}{2}(3 \cdot 7 - 1 \cdot 1) = 10" />
                <p>となり、一致する。同様に <InlineMath math="\varphi'(v') = 3 = \varphi(v)" />、<InlineMath math="\mathrm{tr}\, A' = 5 = \mathrm{tr}\, A" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                縮約は、幾何学や物理学で不変量を作る標準的な方法です。
            </p>

            <ContentBox type="remark" title="幾何学と物理での縮約">
                <p>リーマン幾何学では、曲率を表すリッチテンソル <InlineMath math="R_{ij}" /> を計量の逆行列 <InlineMath math="g^{ij}" /> と縮約して、スカラー曲率</p>
                <BlockMath math="R = \sum_{i, j} g^{ij} R_{ij}" />
                <p>を作ります。これは座標系によらない一つの関数で、曲面の場合にはガウス曲率の <InlineMath math="2" /> 倍になります（微分幾何）。また電磁気学では、電磁場テンソル <InlineMath math="F_{\mu\nu}" /> から添字を上げた <InlineMath math="F^{\mu\nu}" /> と縮約した <InlineMath math="\displaystyle \sum_{\mu, \nu} F_{\mu\nu} F^{\mu\nu}" /> が、ローレンツ変換で不変な量になります。物理の文献では、アインシュタインの縮約記法（§2.4）により和の記号を省いて <InlineMath math="R = g^{ij} R_{ij}" /> のように書くのが普通です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「縮約（コントラクション）」の内容を、次にまとめます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>縮約 <InlineMath math="C^a_b : T^p_q(V) \to T^{p - 1}_{q - 1}(V)" /> は第 <InlineMath math="a" /> 反変因子と第 <InlineMath math="b" /> 共変因子をペアリングする線形写像で、普遍性により基底によらずに定まる。</li>
                    <li>成分では、対応する上下の添字に同じ <InlineMath math="k" /> を入れて和をとる。どの位置を縮約するかで結果は変わる。</li>
                    <li>写像の作用、合成、トレース、添字の下げは、テンソル積と縮約で統一的に表される。</li>
                    <li>すべての添字を縮約したスカラーは基底によらない不変量である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
