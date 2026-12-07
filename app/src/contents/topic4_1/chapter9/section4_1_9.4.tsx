import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertSchmidtAndTraceClass() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクト作用素の中にも、固有値の減り方の速いものと遅いものがあります。行列の成分の2乗和やトレースが意味をもつのは、どのような作用素でしょうか。本節では特異値分解を示し、ヒルベルト＝シュミット作用素とトレース族作用素を定義します。以下、<InlineMath math="H" /> は可分なヒルベルト空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特異値分解</h2>
            <p className="leading-relaxed">自己共役でないコンパクト作用素には、<InlineMath math="T^\ast T" /> の固有展開を使います。</p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (特異値分解)">
                <p><InlineMath math="T \in K(H)" /> とする。正の数 <InlineMath math="s_n" />（非増加）と正規直交系 <InlineMath math="(e_n)" />、<InlineMath math="(f_n)" /> があって、すべての <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="Tx = \sum_n s_n \langle x, e_n\rangle f_n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T^\ast T" /> はコンパクトで正なので、Theorem 9.3-2 より正の固有値 <InlineMath math="s_n^2" /> と固有ベクトル <InlineMath math="e_n" /> で展開できる。<InlineMath math="f_n = Te_n/s_n" /> とおくと</p>
                <BlockMath math="\langle f_n, f_m\rangle = \frac{\langle T^\ast Te_n, e_m\rangle}{s_ns_m} = \delta_{nm}" />
                <p>である。<InlineMath math="\displaystyle x = \sum\langle x,e_n\rangle e_n + z" />（<InlineMath math="z \in \mathrm{Ker}\,T^\ast T" />）と分けると、<InlineMath math="\|Tz\|^2 = \langle T^\ast Tz,z\rangle = 0" /> である。<InlineMath math="T" /> を作用させて主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="s_n" /> を <InlineMath math="T" /> の<b>特異値（singular value）</b>といいます。<InlineMath math="\|T\| = s_1" /> であり、<InlineMath math="s_n \to 0" /> です。</p>

            <ContentBox type="example" title="Example 9.4-1 (ヴォルテラ作用素の特異値)">
                <p>Example 9.3-3 より、<InlineMath math="V" /> の特異値は <InlineMath math="s_n = 1/((n - \tfrac12)\pi)" /> である。<InlineMath math="V" /> は固有値をもたないが、特異値はもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト＝シュミット作用素</h2>
            <p className="leading-relaxed">行列の成分の2乗和にあたる量を考えます。</p>

            <ContentBox type="definition" title="Definition 9.4-1 (ヒルベルト＝シュミット作用素)">
                <p><InlineMath math="(\varphi_k)" /> を <InlineMath math="H" /> の完全正規直交系とする。<InlineMath math="T \in B(H)" /> が</p>
                <BlockMath math="\|T\|_{HS}^2 = \sum_k \|T\varphi_k\|^2 < \infty" />
                <p>を満たすとき、<b>ヒルベルト＝シュミット作用素（Hilbert-Schmidt operator）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-2 (対角作用素)">
                <p><InlineMath math="\ell^2" /> の対角作用素 <InlineMath math="Dx = (d_nx_n)" /> では <InlineMath math="\displaystyle \|D\|_{HS}^2 = \sum|d_n|^2" /> である。<InlineMath math="d_n = 1/n" /> はHS、<InlineMath math="d_n = 1/\sqrt{n}" /> はコンパクトだがHSでない。</p>
            </ContentBox>
            <p className="leading-relaxed">定義が基底の取り方によらないことを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 9.4-2 (HSノルムの性質)">
                <p><InlineMath math="\|T\|_{HS}" /> は完全正規直交系の取り方によらない。また</p>
                <BlockMath math="\begin{aligned} &\|T^\ast\|_{HS} = \|T\|_{HS}, \\ &\|T\| \le \|T\|_{HS} \end{aligned}" />
                <p>であり、HS作用素はコンパクトで</p>
                <BlockMath math="\|T\|_{HS}^2 = \sum_n s_n^2" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2つの完全正規直交系 <InlineMath math="(\varphi_k)" />、<InlineMath math="(\psi_j)" /> にパーセバルの等式を使い、非負項の和の順序を交換すると</p>
                <BlockMath math="\begin{aligned} \sum_k\|T\varphi_k\|^2 &= \sum_{k,j}|\langle T\varphi_k, \psi_j\rangle|^2 \\ &= \sum_j\|T^\ast\psi_j\|^2 \end{aligned}" />
                <p>である。これから基底によらないことと <InlineMath math="\|T^\ast\|_{HS} = \|T\|_{HS}" /> が従う。単位ベクトルを <InlineMath math="\varphi_1" /> とする基底をとれば <InlineMath math="\|T\varphi_1\| \le \|T\|_{HS}" /> なので <InlineMath math="\|T\| \le \|T\|_{HS}" /> である。<InlineMath math="Q_N" /> を <InlineMath math="\varphi_1, \ldots, \varphi_N" /> への射影とすると <InlineMath math="\displaystyle \|T - TQ_N\|^2 \le \sum_{k>N}\|T\varphi_k\|^2 \to 0" /> なので <InlineMath math="T" /> はコンパクトである。特異値分解の <InlineMath math="(e_n)" /> を含む基底をとれば <InlineMath math="\displaystyle \sum\|Te_n\|^2 = \sum s_n^2" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="L^2" /> では、HS作用素は2乗可積分な核の積分作用素に一致します。</p>

            <ContentBox type="theorem" title="Theorem 9.4-3 (積分核による特徴づけ)">
                <p><InlineMath math="I" /> を区間とし、<InlineMath math="k \in L^2(I\times I)" /> とする。核 <InlineMath math="k" /> の積分作用素 <InlineMath math="K" /> は <InlineMath math="L^2(I)" /> のHS作用素で、次が成り立つ。</p>
                <BlockMath math="\|K\|_{HS}^2 = \int_I\int_I |k(s,t)|^2\,ds\,dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完全正規直交系 <InlineMath math="(\varphi_k)" /> に対し <InlineMath math="(K\varphi_k)(s) = \langle k(s,\cdot), \overline{\varphi_k}\rangle" /> である。<InlineMath math="(\overline{\varphi_k})" /> も完全正規直交系なので、ほとんどすべての <InlineMath math="s" /> でパーセバルの等式より <InlineMath math="\displaystyle \sum_k|(K\varphi_k)(s)|^2 = \int_I|k(s,t)|^2dt" /> となる。<InlineMath math="s" /> で積分し、単調収束定理で和と積分を交換する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、<InlineMath math="L^2(I)" /> のどのHS作用素も、このような核をもちます。特異値分解から <InlineMath math="\displaystyle k(s,t) = \sum s_nf_n(s)\overline{e_n(t)}" /> と作ればよいからです。</p>

            <ContentBox type="example" title="Example 9.4-3 (核 min(s,t))">
                <p><InlineMath math="G" /> の核 <InlineMath math="\min(s,t)" /> では <InlineMath math="\displaystyle \int_0^1\int_0^1\min(s,t)^2 = 1/6" /> である。固有値の2乗和 <InlineMath math="\displaystyle \sum 1/((n-\tfrac12)\pi)^4 = 1/6" /> と一致し、<InlineMath math="\displaystyle \sum 1/(2n-1)^4 = \pi^4/96" /> を確かめられる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トレース族作用素</h2>
            <p className="leading-relaxed">行列のトレースが定義できるのは、特異値の和が有限な作用素です。</p>

            <ContentBox type="definition" title="Definition 9.4-2 (トレース族とトレース)">
                <p><InlineMath math="T \in K(H)" /> の特異値が <InlineMath math="\displaystyle \sum_n s_n < \infty" /> を満たすとき、<InlineMath math="T" /> を<b>トレース族作用素（trace class operator）</b>といい、<InlineMath math="\displaystyle \|T\|_1 = \sum s_n" /> とする。このとき完全正規直交系 <InlineMath math="(\varphi_k)" /> に対し、次の量を<b>トレース（trace）</b>という。</p>
                <BlockMath math="\mathrm{Tr}\,T = \sum_k \langle T\varphi_k, \varphi_k\rangle" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-4 (階数1の作用素)">
                <p><InlineMath math="Tx = \langle x,v\rangle u" /> は特異値が <InlineMath math="\|u\|\,\|v\|" /> ただ1つで、<InlineMath math="\displaystyle \mathrm{Tr}\,T = \sum_k\langle\varphi_k,v\rangle\langle u,\varphi_k\rangle = \langle u,v\rangle" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">トレースが確かに定まることを示します。</p>

            <ContentBox type="theorem" title="Theorem 9.4-4 (トレースの整合性)">
                <p><InlineMath math="T" /> がトレース族ならば、<InlineMath math="\mathrm{Tr}\,T" /> の級数は絶対収束し、完全正規直交系の取り方によらない。また</p>
                <BlockMath math="|\mathrm{Tr}\,T| \le \|T\|_1" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異値分解より <InlineMath math="\displaystyle \langle T\varphi_k,\varphi_k\rangle = \sum_n s_n\langle\varphi_k,e_n\rangle\langle f_n,\varphi_k\rangle" /> である。コーシー＝シュワルツの不等式とパーセバルの等式より</p>
                <BlockMath math="\sum_k |\langle\varphi_k,e_n\rangle\langle f_n,\varphi_k\rangle| \le \|e_n\|\,\|f_n\| = 1" />
                <p>なので、2重級数は絶対収束し、和は <InlineMath math="\displaystyle \sum s_n" /> 以下である。順序を交換すると <InlineMath math="\displaystyle \sum_n s_n\sum_k\langle f_n,\varphi_k\rangle\langle\varphi_k,e_n\rangle = \sum_n s_n\langle f_n,e_n\rangle" /> となり、右辺は基底によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積分作用素では、トレースは次のように現れます。</p>

            <ContentBox type="example" title="Example 9.4-5 (積分作用素のトレース)">
                <p>核 <InlineMath math="\min(s,t)" /> の <InlineMath math="G" /> は正の固有値の和が有限でトレース族であり、<InlineMath math="\displaystyle \mathrm{Tr}\,G = \sum\lambda_n = 1/2" /> である。これは対角線上の積分 <InlineMath math="\displaystyle \int_0^1 t\,dt" /> に一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="密度作用素">
                <p>量子統計力学では、混合状態は正のトレース族作用素 <InlineMath math="\rho" /> で <InlineMath math="\mathrm{Tr}\,\rho = 1" /> を満たすもの（<b>密度作用素</b>）で表され、物理量 <InlineMath math="A" /> の期待値は <InlineMath math="\mathrm{Tr}(\rho A)" /> です。なお、連続な核の積分作用素がいつもトレース族になるわけではありません。正値性などの条件のもとでは、トレースが対角線の積分で表されます（マーサーの定理）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト作用素は特異値分解 <InlineMath math="\displaystyle Tx = \sum s_n\langle x,e_n\rangle f_n" /> をもつ（Theorem 9.4-1）。</li>
                    <li>HS作用素は <InlineMath math="\displaystyle \sum s_n^2 < \infty" /> の作用素で、<InlineMath math="L^2" /> では2乗可積分核の積分作用素である（Theorem 9.4-2、Theorem 9.4-3）。</li>
                    <li><InlineMath math="\displaystyle \sum s_n < \infty" /> の作用素にはトレースが定まる（Theorem 9.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
