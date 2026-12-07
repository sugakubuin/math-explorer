import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BorderedHessian() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ラグランジュの未定乗数法で得られるのは、極値の候補でした。本節では、候補が極大か極小かを2階微分で判定する方法を学びます。制約があるため、ヘッセ行列の定値性は、制約に沿った方向だけで調べます。</p>
            <p className="leading-relaxed">以下では、<InlineMath math="f, g" /> を <InlineMath math="\mathbb{R}^n" /> の開集合上の <InlineMath math="C^2" /> 級関数とします。点 <InlineMath math="\mathbf{a}" /> は <InlineMath math="g(\mathbf{a}) = 0" />、<InlineMath math="\nabla g(\mathbf{a}) \neq \mathbf{0}" /> を満たし、ある <InlineMath math="\lambda" /> について <InlineMath math="\nabla f(\mathbf{a}) = \lambda \nabla g(\mathbf{a})" /> が成り立つとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2階の十分条件</h2>
            <p className="leading-relaxed"><InlineMath math="L = f - \lambda g" />（<InlineMath math="\lambda" /> は固定）とおくと、制約面の上では <InlineMath math="L = f" /> です。しかも <InlineMath math="\mathbf{a}" /> で <InlineMath math="\nabla L = \mathbf{0}" /> です。そこで、<InlineMath math="L" /> のヘッセ行列を接方向に制限して調べます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (制約付き極値の2階の十分条件)">
                <p><InlineMath math="H" /> を <InlineMath math="L" /> の <InlineMath math="\mathbf{a}" /> におけるヘッセ行列、<InlineMath math="T = \{ \mathbf{v} \mid \nabla g(\mathbf{a}) \cdot \mathbf{v} = 0 \}" /> とする。</p>
                <p>(1) <InlineMath math="\mathbf{v} \in T" />、<InlineMath math="\mathbf{v} \neq \mathbf{0}" /> で常に <InlineMath math="{}^t\mathbf{v} H \mathbf{v} > 0" /> ならば、<InlineMath math="f" /> は制約のもとで <InlineMath math="\mathbf{a}" /> において狭義の極小値をとる。</p>
                <p>(2) 常に <InlineMath math="{}^t\mathbf{v} H \mathbf{v} < 0" /> ならば、狭義の極大値をとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) を示す。結論が偽ならば、<InlineMath math="g(\mathbf{x}_k) = 0" />、<InlineMath math="\mathbf{x}_k \neq \mathbf{a}" />、<InlineMath math="\mathbf{x}_k \to \mathbf{a}" />、<InlineMath math="f(\mathbf{x}_k) \leq f(\mathbf{a})" /> となる点列がある。<InlineMath math="\mathbf{x}_k = \mathbf{a} + t_k \mathbf{v}_k" />（<InlineMath math="t_k > 0" />、<InlineMath math="\|\mathbf{v}_k\| = 1" />）と書く。単位球面はコンパクトなので、部分列をとって <InlineMath math="\mathbf{v}_k \to \mathbf{v}" /> としてよい。</p>
                <p><InlineMath math="g(\mathbf{x}_k) - g(\mathbf{a}) = 0" /> を <InlineMath math="t_k" /> で割って極限をとると <InlineMath math="\nabla g(\mathbf{a}) \cdot \mathbf{v} = 0" /> となり、<InlineMath math="\mathbf{v} \in T" /> である。次に <InlineMath math="L" /> のテイラー展開を使う。<InlineMath math="\nabla L(\mathbf{a}) = \mathbf{0}" /> より次を得る。</p>
                <BlockMath math="f(\mathbf{x}_k) - f(\mathbf{a}) = \frac{t_k^2}{2}\, {}^t\mathbf{v}_k H \mathbf{v}_k + o(t_k^2)" />
                <p>左辺は <InlineMath math="0" /> 以下なので、<InlineMath math="t_k^2" /> で割って極限をとると <InlineMath math="{}^t\mathbf{v} H \mathbf{v} \leq 0" /> となる。これは仮定に反する。(2) は <InlineMath math="f, \lambda" /> の符号を変えて (1) を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="H" /> が全空間で不定でも、<InlineMath math="T" /> の上で定値なら極値になります。ここが、制約のない場合との違いです。</p>

            <ContentBox type="example" title="Example 7.4-1 (接方向だけの定値性)">
                <p><InlineMath math="f = xy" /> を <InlineMath math="g = x + y - 2 = 0" /> のもとで考える。候補は <InlineMath math="(1, 1)" />、<InlineMath math="\lambda = 1" /> である。<InlineMath math="H" /> は <InlineMath math="f" /> のヘッセ行列で、<InlineMath math="{}^t\mathbf{v} H \mathbf{v} = 2 v_1 v_2" /> は不定である。しかし <InlineMath math="T" /> の元は <InlineMath math="\mathbf{v} = (s, -s)" /> で、値は <InlineMath math="-2 s^2 < 0" /> となる。よって <InlineMath math="(1, 1)" /> は制約付きの極大点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縁付きヘッセ行列による判定</h2>
            <p className="leading-relaxed">接空間の基底を取らなくても、行列式の符号で判定できます。2変数1制約の場合を扱います。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (縁付きヘッセ行列)">
                <p><InlineMath math="H" /> の周りに <InlineMath math="\nabla g(\mathbf{a})" /> を並べた次の <InlineMath math="(n+1)" /> 次対称行列を、<b>縁付きヘッセ行列（bordered Hessian）</b>という。</p>
                <BlockMath math="\bar{H} = \begin{pmatrix} 0 & {}^t \nabla g(\mathbf{a}) \\ \nabla g(\mathbf{a}) & H \end{pmatrix}" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-2 (2変数の縁付きヘッセ行列)">
                <p>Example 7.4-1 では <InlineMath math="\nabla g = (1, 1)" /> であり、次のようになる。</p>
                <BlockMath math="\bar{H} = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}" />
                <p>行列式は <InlineMath math="2 > 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">2変数では、この行列式の符号が、接方向の2次形式の符号と逆になります。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (2変数の判定法)">
                <p><InlineMath math="n = 2" /> とする。</p>
                <p>(1) <InlineMath math="\det \bar{H} > 0" /> ならば、<InlineMath math="\mathbf{a}" /> は制約付きの極大点である。</p>
                <p>(2) <InlineMath math="\det \bar{H} < 0" /> ならば、<InlineMath math="\mathbf{a}" /> は制約付きの極小点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\nabla g = (p, q)" />、<InlineMath math="H" /> の成分を <InlineMath math="h_{11}, h_{12}, h_{22}" /> とする。第1行で展開すると次を得る。</p>
                <BlockMath math="\det \bar{H} = - ( q^2 h_{11} - 2pq h_{12} + p^2 h_{22} )" />
                <p><InlineMath math="T" /> は <InlineMath math="\mathbf{v} = (q, -p)" /> で張られ、括弧の中は <InlineMath math="{}^t\mathbf{v} H \mathbf{v}" /> に等しい。したがって <InlineMath math="\det \bar{H} = -{}^t\mathbf{v} H \mathbf{v}" /> である。<InlineMath math="T" /> の元は <InlineMath math="\mathbf{v}" /> の定数倍なので、Theorem 7.4-1 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">行列式が <InlineMath math="0" /> のときは、この方法では判定できません。</p>

            <ContentBox type="example" title="Example 7.4-3 (円周上の関数)">
                <p><InlineMath math="f = x + y" />、<InlineMath math="g = x^2 + y^2 - 2" /> とする。候補は <InlineMath math="(1,1)" />（<InlineMath math="\lambda = 1/2" />）と <InlineMath math="(-1,-1)" />（<InlineMath math="\lambda = -1/2" />）で、<InlineMath math="H = -2\lambda I" /> である。<InlineMath math="(1,1)" /> では <InlineMath math="\nabla g = (2,2)" />、<InlineMath math="H = -I" /> から <InlineMath math="\det \bar{H} = 8 > 0" /> となり、極大である。<InlineMath math="(-1,-1)" /> では <InlineMath math="\det \bar{H} = -8 < 0" /> となり、極小である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="多変数・多制約の場合と経済学">
                <p>変数が <InlineMath math="n" /> 個、制約が <InlineMath math="m" /> 個のときは、縁付きヘッセ行列の首座小行列式を <InlineMath math="n - m" /> 個調べ、符号の並びで判定します。経済学では、予算制約のもとで効用を最大にする問題の2階条件として、この判定法がよく使われます。ラグランジュ関数の符号の取り方は本によって異なるので、行列の成分の符号に注意してください。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>制約付き極値の2階条件は、<InlineMath math="L = f - \lambda g" /> のヘッセ行列を接空間で調べる。</li>
                    <li>全空間で不定でも、接空間で定値なら極値である。</li>
                    <li>2変数では、縁付きヘッセ行列の行列式が正なら極大、負なら極小である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
