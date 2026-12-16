import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TensorAlgebra() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §3.1 では、テンソルどうしを掛けると階数が足し合わされることを見ました。そこで、あらゆる階数の（反変）テンソルを一つの空間にまとめれば、テンソル積を乗法とする「代数」が得られます。これがテンソル代数で、多項式環を非可換にしたものと考えることができます。この節ではテンソル代数を定義し、それが「最も自由な」結合代数であるという普遍性を示します。Chapter 4 の外積代数は、テンソル代数をイデアルで割って作ります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソル代数の定義</h2>

            <p className="leading-relaxed">
                以下で <InlineMath math="K" /> 上の代数というときは、3-9 環論 の Definition 12.3-1 の <InlineMath math="K" />-多元環、すなわち単位元をもつ環 <InlineMath math="A" /> であって <InlineMath math="K" /> 上のベクトル空間でもあり、乗法が双線形（<InlineMath math="a(xy) = (ax)y = x(ay)" />）であるものを指します。行列環 <InlineMath math="M_n(K)" /> や多項式環 <InlineMath math="K[x]" /> が典型例です。テンソル積 <InlineMath math="V^{\otimes k} \otimes V^{\otimes l} \cong V^{\otimes (k + l)}" />（Proposition 2.3-3 の結合律）を乗法とみなして、次の代数を作ります。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (テンソル代数)">
                <p><InlineMath math="V^{\otimes 0} = K" />、<InlineMath math="V^{\otimes 1} = V" />、<InlineMath math="V^{\otimes k} = V \otimes \cdots \otimes V" />（<InlineMath math="k" /> 個）とし、直和</p>
                <BlockMath math="T(V) = \bigoplus_{k = 0}^{\infty} V^{\otimes k}" />
                <p>を考える。<InlineMath math="T(V)" /> の元は、有限個の <InlineMath math="k" /> を除いて <InlineMath math="0" /> である成分 <InlineMath math="x_k \in V^{\otimes k}" /> の和 <InlineMath math="x = x_0 + x_1 + x_2 + \cdots" /> である。乗法を、斉次成分どうしでは</p>
                <BlockMath math="\begin{aligned} &(v_1 \otimes \cdots \otimes v_k) \otimes (w_1 \otimes \cdots \otimes w_l) \\ &\quad = v_1 \otimes \cdots \otimes v_k \otimes w_1 \otimes \cdots \otimes w_l \end{aligned}" />
                <p>（<InlineMath math="V^{\otimes 0} = K" /> の元との積はスカラー倍）とし、一般の元へは双線形に拡張して定める。この乗法も <InlineMath math="\otimes" /> と書く。<InlineMath math="T(V)" /> を <InlineMath math="V" /> の<b>テンソル代数（tensor algebra）</b>といい、<InlineMath math="V^{\otimes k}" /> の元を <InlineMath math="k" /> 次の<b>斉次元（homogeneous element）</b>という。<InlineMath math="T^\bullet(V)" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (1 次元の場合)">
                <p><InlineMath math="V = Ke" />（<InlineMath math="e \neq 0" />）とする。Theorem 2.3-2 より <InlineMath math="V^{\otimes k}" /> は <InlineMath math="e^{\otimes k} = e \otimes \cdots \otimes e" />（<InlineMath math="k" /> 個）で張られる <InlineMath math="1" /> 次元空間で、<InlineMath math="e^{\otimes k} \otimes e^{\otimes l} = e^{\otimes (k + l)}" /> である。したがって <InlineMath math="e^{\otimes k} \mapsto x^k" /> により <InlineMath math="T(V)" /> は多項式環 <InlineMath math="K[x]" /> と同型である。たとえば</p>
                <BlockMath math="\begin{aligned} &(1 + e) \otimes (2 - e^{\otimes 2}) \\ &\quad = 2 + 2e - e^{\otimes 2} - e^{\otimes 3} \end{aligned}" />
                <p>は <InlineMath math="(1 + x)(2 - x^2) = 2 + 2x - x^2 - x^3" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                テンソル代数が実際に代数になっていることを確かめます。要点は、テンソル積の結合律です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (テンソル代数の構造)">
                <p><InlineMath math="T(V)" /> は、単位元 <InlineMath math="1 \in K = V^{\otimes 0}" /> をもつ（結合的な）<InlineMath math="K" /> 上の代数であり、</p>
                <BlockMath math="V^{\otimes k} \otimes V^{\otimes l} \subset V^{\otimes (k + l)}" />
                <p>を満たす。さらに <InlineMath math="\dim V \geq 2" /> ならば <InlineMath math="T(V)" /> は非可換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>乗法の well-definedness：<InlineMath math="(v_1, \ldots, v_k, w_1, \ldots, w_l) \mapsto v_1 \otimes \cdots \otimes w_l" /> は <InlineMath math="(k + l)" /> 重線形なので、普遍性から <InlineMath math="(v_1 \otimes \cdots \otimes v_k) \otimes (w_1 \otimes \cdots \otimes w_l) \mapsto v_1 \otimes \cdots \otimes w_l" /> を満たす線形写像 <InlineMath math="V^{\otimes k} \otimes V^{\otimes l} \to V^{\otimes (k + l)}" /> がある（Proposition 2.3-3 (2) と同じ議論）。これを双線形写像 <InlineMath math="V^{\otimes k} \times V^{\otimes l} \to V^{\otimes (k + l)}" /> とみたものが斉次成分の乗法であり、純粋テンソル以外の元についても矛盾なく定まる。斉次成分ごとの乗法を双線形に足し合わせれば、<InlineMath math="T(V)" /> 上の双線形な乗法が得られる。分配法則とスカラーとの両立はこの双線形性にほかならない。</p>
                <p className="mt-2">結合律：<InlineMath math="(x \otimes y) \otimes z" /> と <InlineMath math="x \otimes (y \otimes z)" /> はどちらも <InlineMath math="(x, y, z)" /> について <InlineMath math="3" /> 重線形なので、純粋テンソル <InlineMath math="x, y, z" /> で一致すればよい。そのときはどちらも因子を順に並べた純粋テンソルなので一致する。</p>
                <p className="mt-2">単位元：<InlineMath math="1 \otimes x = x \otimes 1 = x" /> は、<InlineMath math="K" /> の元との積がスカラー倍であることから従う。</p>
                <p className="mt-2">非可換性：<InlineMath math="e_1, e_2" /> が一次独立なら、<InlineMath math="e_1 \otimes e_2" /> と <InlineMath math="e_2 \otimes e_1" /> は <InlineMath math="V^{\otimes 2}" /> の異なる基底元（Theorem 2.3-2）なので、<InlineMath math="e_1 \otimes e_2 \neq e_2 \otimes e_1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                非可換性は、展開の結果を見ると実感できます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (非可換性の計算)">
                <p><InlineMath math="V = K^2" /> で、分配法則により展開すると</p>
                <BlockMath math="\begin{aligned} &(e_1 + e_2) \otimes (e_1 - e_2) \\ &\quad = e_1 \otimes e_1 - e_1 \otimes e_2 + e_2 \otimes e_1 - e_2 \otimes e_2, \\ &(e_1 - e_2) \otimes (e_1 + e_2) \\ &\quad = e_1 \otimes e_1 + e_1 \otimes e_2 - e_2 \otimes e_1 - e_2 \otimes e_2 \end{aligned}" />
                <p>である。両者の差は <InlineMath math="2(e_2 \otimes e_1 - e_1 \otimes e_2)" /> で、<InlineMath math="K" /> の標数が <InlineMath math="2" /> でなければ <InlineMath math="0" /> ではない。可換な多項式環なら <InlineMath math="(x + y)(x - y) = (x - y)(x + y) = x^2 - y^2" /> となるところだが、テンソル代数では <InlineMath math="e_1 \otimes e_2" /> と <InlineMath math="e_2 \otimes e_1" /> が打ち消し合わない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソル代数の普遍性</h2>

            <p className="leading-relaxed">
                テンソル代数では、<InlineMath math="V" /> の元どうしの積に結合律以外の関係式が何も課されていません。このことは、<InlineMath math="V" /> から任意の代数への線形写像が、テンソル代数からの代数準同型に一意に延長できるという普遍性として表現されます。多項式環で「変数の行き先を決めれば代入写像が決まる」（3-9 環論 の Theorem 4.2-1）のと同じ形です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (テンソル代数の普遍性)">
                <p><InlineMath math="A" /> を <InlineMath math="K" /> 上の代数、<InlineMath math="f : V \to A" /> を線形写像とする。このとき、</p>
                <BlockMath math="\tilde{f}|_V = f" />
                <p>を満たす代数準同型（単位元を保つ環準同型で <InlineMath math="K" />-線形なもの）<InlineMath math="\tilde{f} : T(V) \to A" /> がただ一つ存在する。この意味で <InlineMath math="T(V)" /> は <InlineMath math="V" /> 上の<b>自由結合代数（free associative algebra）</b>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：<InlineMath math="k \geq 1" /> について、<InlineMath math="(v_1, \ldots, v_k) \mapsto f(v_1) f(v_2) \cdots f(v_k)" />（<InlineMath math="A" /> での積）は、<InlineMath math="A" /> の乗法が双線形なので <InlineMath math="k" /> 重線形である。普遍性から</p>
                <BlockMath math="\tilde{f}_k(v_1 \otimes \cdots \otimes v_k) = f(v_1) \cdots f(v_k)" />
                <p>を満たす線形写像 <InlineMath math="\tilde{f}_k : V^{\otimes k} \to A" /> が得られる。<InlineMath math="\tilde{f}_0(a) = a \cdot 1_A" /> とし、<InlineMath math="\tilde{f}" /> を各斉次成分で <InlineMath math="\tilde{f}_k" /> となる線形写像とする。純粋テンソル <InlineMath math="x = v_1 \otimes \cdots \otimes v_k" />、<InlineMath math="y = w_1 \otimes \cdots \otimes w_l" /> について</p>
                <BlockMath math="\begin{aligned} \tilde{f}(x \otimes y) &= f(v_1) \cdots f(v_k) f(w_1) \cdots f(w_l) \\ &= \tilde{f}(x)\, \tilde{f}(y) \end{aligned}" />
                <p>であり、両辺は <InlineMath math="(x, y)" /> について双線形なので、すべての <InlineMath math="x, y" /> で <InlineMath math="\tilde{f}(x \otimes y) = \tilde{f}(x)\tilde{f}(y)" /> が成り立つ。また <InlineMath math="\tilde{f}(1) = 1_A" />、<InlineMath math="\tilde{f}|_V = \tilde{f}_1 = f" /> である。</p>
                <p className="mt-2">一意性：代数準同型 <InlineMath math="g" /> が <InlineMath math="g|_V = f" /> を満たせば、<InlineMath math="g(v_1 \otimes \cdots \otimes v_k) = g(v_1) \cdots g(v_k) = f(v_1) \cdots f(v_k)" />、<InlineMath math="g(a) = a\, g(1) = a \cdot 1_A" /> である。これらの元は <InlineMath math="T(V)" /> を張るので、<InlineMath math="g = \tilde{f}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性を使うと、<InlineMath math="V" /> の基底の行き先を決めるだけで、テンソル代数から行列環などへの準同型が作れます。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (行列への準同型)">
                <p><InlineMath math="V = K^2" />、<InlineMath math="A = M_2(K)" /> とし、線形写像 <InlineMath math="f" /> を</p>
                <BlockMath math="f(e_1) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad f(e_2) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}" />
                <p>で定める。Theorem 3.2-1 の <InlineMath math="\tilde{f}" /> について、行列の積を計算すると</p>
                <BlockMath math="\begin{aligned} \tilde{f}(e_1 \otimes e_1) &= f(e_1)^2 = O, \\ \tilde{f}(e_1 \otimes e_2 - e_2 \otimes e_1) &= f(e_1)f(e_2) - f(e_2)f(e_1) \\ &= \mathrm{diag}(1, -1) \end{aligned}" />
                <p>となる。<InlineMath math="e_1 \otimes e_1 \neq 0" /> だが像は <InlineMath math="O" /> なので <InlineMath math="\tilde{f}" /> は単射でない。一方、<InlineMath math="e_1 \otimes e_2 - e_2 \otimes e_1" /> の像が <InlineMath math="O" /> でないことは、<InlineMath math="T(V)" /> の非可換性を行列環が「検出」していることを示している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                テンソル代数は、変数が互いに可換でない多項式環と見ることもできます。可換性の関係式を課すと、通常の多項式環に戻ります。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (非可換多項式環と多項式環)">
                <p><InlineMath math="V = K^n" /> とすると、<InlineMath math="V^{\otimes k}" /> の基底 <InlineMath math="e_{i_1} \otimes \cdots \otimes e_{i_k}" /> は、文字 <InlineMath math="x_1, \ldots, x_n" /> の長さ <InlineMath math="k" /> の語 <InlineMath math="x_{i_1} x_{i_2} \cdots x_{i_k}" /> と対応し、積は語の連結になる。したがって <InlineMath math="T(K^n)" /> は、語を基底とし連結を積とする<b>非可換多項式環</b> <InlineMath math="K\langle x_1, \ldots, x_n \rangle" /> と同型である。</p>
                <p className="mt-2">次に <InlineMath math="n = 2" /> とし、Theorem 3.2-1 で <InlineMath math="e_i \mapsto x_i" /> から作った準同型 <InlineMath math="\tilde{f} : T(K^2) \to K[x_1, x_2]" /> を考える。<InlineMath math="2" /> 次の部分では、<InlineMath math="4" /> 個の基底</p>
                <BlockMath math="e_1 \otimes e_1, \quad e_1 \otimes e_2, \quad e_2 \otimes e_1, \quad e_2 \otimes e_2" />
                <p>がそれぞれ <InlineMath math="x_1^2, x_1 x_2, x_1 x_2, x_2^2" /> に移る。像は <InlineMath math="3" /> 次元で、核は <InlineMath math="e_1 \otimes e_2 - e_2 \otimes e_1" /> の張る <InlineMath math="1" /> 次元空間である。<InlineMath math="T(V)" /> を <InlineMath math="e_i \otimes e_j - e_j \otimes e_i" /> の生成する両側イデアル（3-9 環論 の Definition 2.1-1）で割ると、変数が可換になり多項式環 <InlineMath math="K[x_1, \ldots, x_n]" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 3.2-4 のように、テンソル代数を適当な両側イデアルで割ると、さまざまな重要な代数が得られます。
            </p>

            <ContentBox type="remark" title="商代数としての構成">
                <p>テンソル代数 <InlineMath math="T(V)" /> は関係式のない「自由な」代数なので、欲しい関係式で生成される両側イデアルで割れば、その関係式を満たす代数が得られます。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="v \otimes w - w \otimes v" /> で割ると対称代数 <InlineMath math="S(V)" />（<InlineMath math="V = K^n" /> なら多項式環 <InlineMath math="K[x_1, \ldots, x_n]" />）。</li>
                    <li><InlineMath math="v \otimes v" /> で割ると外積代数 <InlineMath math="\Lambda(V)" />（Chapter 4）。</li>
                    <li>二次形式 <InlineMath math="q" /> について <InlineMath math="v \otimes v - q(v)" /> で割るとクリフォード代数 <InlineMath math="\mathrm{Cl}(V, q)" />。</li>
                </ul>
                <p className="mt-2">対称代数とクリフォード代数はより進んだ多重線形代数学で詳しく扱います。それぞれの代数の普遍性は、Theorem 3.2-1 の普遍性から「関係式を満たす写像に限る」ことで導かれます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「テンソル代数<InlineMath math="T(V)" />」の内容を、次にまとめます。続く §3.3 では「対称テンソルと交代テンソル」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テンソル代数 <InlineMath math="\displaystyle T(V) = \bigoplus_{k \geq 0} V^{\otimes k}" /> は、テンソル積を乗法とする単位元つき結合代数で、<InlineMath math="V^{\otimes k} \otimes V^{\otimes l} \subset V^{\otimes (k + l)}" /> を満たす。</li>
                    <li><InlineMath math="\dim V \geq 2" /> なら非可換で、<InlineMath math="T(K^n) \cong K\langle x_1, \ldots, x_n \rangle" />（非可換多項式環）。</li>
                    <li>普遍性：線形写像 <InlineMath math="f : V \to A" /> は代数準同型 <InlineMath math="\tilde{f} : T(V) \to A" /> に一意に延長される。</li>
                    <li>対称代数・外積代数・クリフォード代数は、<InlineMath math="T(V)" /> を両側イデアルで割って得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
