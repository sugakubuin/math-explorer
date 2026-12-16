import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NoetherianRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                PID ではすべてのイデアルが 1 個の元で生成されました。この条件を「有限個の元で生成される」に弱めたものがネーター環です。この節では、ネーター環が昇鎖条件を満たす環と一致することを示し、剰余環と局所化によってネーター性が保たれることを確かめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーター環</h2>

            <p className="leading-relaxed">
                イデアルが有限個の元で生成されるとき、そのイデアルは有限生成であるといいます。すべてのイデアルがこの性質をもつ環に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 9.2-1 (ネーター環)">
                <p>可換環 <InlineMath math="R" /> のすべてのイデアルが有限生成であるとき、すなわち任意のイデアル <InlineMath math="I" /> に対して <InlineMath math="I = (a_1, \ldots, a_k)" /> となる有限個の元 <InlineMath math="a_1, \ldots, a_k \in I" /> が存在するとき、<InlineMath math="R" /> を<b>ネーター環</b>（Noetherian ring）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (ネーター環の例)">
                <p>(1) 体 <InlineMath math="K" /> のイデアルは <InlineMath math="(0)" /> と <InlineMath math="K = (1)" /> だけなので、<InlineMath math="K" /> はネーター環である。</p>
                <p className="mt-2">(2) PID のイデアルは 1 個の元で生成されるので、PID はネーター環である。たとえば <InlineMath math="\mathbb{Z}" />、体 <InlineMath math="K" /> 上の <InlineMath math="K[x]" />、ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> はネーター環である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}/n\mathbb{Z}" />（<InlineMath math="n \geq 1" />）は有限集合なので、任意のイデアル <InlineMath math="I" /> は自分自身の有限個の元で生成される（<InlineMath math="I = (I)" />）。よって <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> はネーター環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ネーター環であることは、前節の昇鎖条件や極大条件と同値です。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (ネーター環の特徴づけ)">
                <p>可換環 <InlineMath math="R" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="R" /> はネーター環である。</p>
                <p className="mt-2">(2) <InlineMath math="R" /> は昇鎖条件を満たす。</p>
                <p className="mt-2">(3) <InlineMath math="R" /> は極大条件を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) と (3) の同値は Proposition 9.1-1 である。</p>
                <p className="mt-2">(1) <InlineMath math="\Rightarrow" /> (2)：増大列 <InlineMath math="I_1 \subset I_2 \subset \cdots" /> に対し <InlineMath math="\displaystyle I = \bigcup_n I_n" /> とおく。<InlineMath math="a, b \in I" /> なら、ある <InlineMath math="n" /> で <InlineMath math="a, b \in I_n" /> となるので <InlineMath math="a - b \in I_n \subset I" /> であり、<InlineMath math="r \in R" /> について <InlineMath math="ra \in I" /> である。よって <InlineMath math="I" /> はイデアルであり、仮定より <InlineMath math="I = (a_1, \ldots, a_k)" /> と書ける。各 <InlineMath math="a_i" /> はある <InlineMath math="I_{n_i}" /> に属するので、<InlineMath math="\displaystyle N = \max_i n_i" /> とおくと <InlineMath math="a_1, \ldots, a_k \in I_N" /> である。すると <InlineMath math="m \geq N" /> について</p>
                <BlockMath math="I = (a_1, \ldots, a_k) \subset I_N \subset I_m \subset I" />
                <p>となり、<InlineMath math="I_m = I_N" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：有限生成でないイデアル <InlineMath math="I" /> があったとする。<InlineMath math="a_1 \in I" /> を選ぶ。<InlineMath math="a_1, \ldots, a_n" /> が選べたとすると、<InlineMath math="(a_1, \ldots, a_n) \neq I" /> なので <InlineMath math="a_{n+1} \in I \setminus (a_1, \ldots, a_n)" /> が選べる。すると</p>
                <BlockMath math="(a_1) \subsetneq (a_1, a_2) \subsetneq (a_1, a_2, a_3) \subsetneq \cdots" />
                <p>は停止しない増大列となり、昇鎖条件に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 9.1-1 の無限変数多項式環は、この定理からネーター環でないことが分かります。
            </p>

            <ContentBox type="example" title="Example 9.2-2 (無限変数多項式環)">
                <p>体 <InlineMath math="k" /> 上の <InlineMath math="R = k[x_1, x_2, \ldots]" /> では、Example 9.1-1 (2) の列 <InlineMath math="(x_1) \subsetneq (x_1, x_2) \subsetneq \cdots" /> が停止しないので、Theorem 9.2-1 より <InlineMath math="R" /> はネーター環でない。実際、イデアル <InlineMath math="I = (x_1, x_2, \ldots)" /> は有限生成でない。<InlineMath math="I = (f_1, \ldots, f_k)" /> とすると、各 <InlineMath math="f_i" /> に現れる変数は有限個なので、すべて <InlineMath math="x_1, \ldots, x_n" /> の中にあるような <InlineMath math="n" /> がとれる。<InlineMath math="f_i \in I" /> は定数項が <InlineMath math="0" /> の多項式なので、<InlineMath math="f_i \in (x_1, \ldots, x_n)" /> である。すると <InlineMath math="x_{n+1} \in I \subset (x_1, \ldots, x_n)" /> となり、Example 9.1-1 (2) に反する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">剰余環と局所化</h2>

            <p className="leading-relaxed">
                ネーター環から新しい環を作る操作のうち、剰余環と局所化はネーター性を保ちます。まず剰余環を扱います。
            </p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (剰余環のネーター性)">
                <p><InlineMath math="R" /> がネーター環で <InlineMath math="I" /> がイデアルならば、<InlineMath math="R/I" /> はネーター環である。より一般に、ネーター環からの全射環準同型 <InlineMath math="\varphi : R \to R'" /> があれば、<InlineMath math="R'" /> はネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第一同型定理（Theorem 2.4-1）より <InlineMath math="R' \cong R/\ker\varphi" /> なので、前半を示せばよい。<InlineMath math="\pi : R \to R/I" /> を自然な全射とする。対応定理（Theorem 2.6-1）より、<InlineMath math="R/I" /> のイデアル <InlineMath math="\bar{J}" /> は <InlineMath math="R" /> のイデアル <InlineMath math="J = \pi^{-1}(\bar{J})" />（<InlineMath math="I" /> を含む）によって <InlineMath math="\bar{J} = \pi(J)" /> と書ける。<InlineMath math="R" /> はネーター環なので <InlineMath math="J = (a_1, \ldots, a_k)" /> と書ける。<InlineMath math="J" /> の元 <InlineMath math="\displaystyle \sum_i r_i a_i" /> の像は <InlineMath math="\displaystyle \sum_i \pi(r_i)\pi(a_i)" /> なので、<InlineMath math="\bar{J} = (\pi(a_1), \ldots, \pi(a_k))" /> は有限生成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な環を剰余環として表すと、そのネーター性が分かることがあります。
            </p>

            <ContentBox type="example" title={<span>Example 9.2-3 (<InlineMath math="\mathbb{Z}[x]/(x^2 + 1) \cong \mathbb{Z}[i]" />)</span>}>
                <p>代入準同型 <InlineMath math="\varphi : \mathbb{Z}[x] \to \mathbb{Z}[i]" />、<InlineMath math="f \mapsto f(i)" /> を考える。<InlineMath math="a + bi = \varphi(a + bx)" /> なので <InlineMath math="\varphi" /> は全射である。<InlineMath math="x^2 + 1" /> はモニックなので、<InlineMath math="f \in \mathbb{Z}[x]" /> を割ると（Theorem 4.1-2）</p>
                <BlockMath math="f = (x^2 + 1)q + (a + bx)" />
                <p>（<InlineMath math="q \in \mathbb{Z}[x]" />、<InlineMath math="a, b \in \mathbb{Z}" />）と書ける。<InlineMath math="\varphi(f) = a + bi" /> なので、<InlineMath math="f \in \ker\varphi" /> は <InlineMath math="a = b = 0" />、すなわち <InlineMath math="f \in (x^2 + 1)" /> と同値である。よって第一同型定理より <InlineMath math="\mathbb{Z}[x]/(x^2 + 1) \cong \mathbb{Z}[i]" /> である。次節で <InlineMath math="\mathbb{Z}[x]" /> がネーター環であることを示すと、Proposition 9.2-1 からも <InlineMath math="\mathbb{Z}[i]" /> がネーター環であることが従う。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に局所化を扱います。<InlineMath math="R" /> から <InlineMath math="S^{-1}R" /> への自然な環準同型を <InlineMath math="\iota(a) = a/1" /> と書きます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.2-2 (局所化のネーター性)">
                <p><InlineMath math="R" /> がネーター環で <InlineMath math="S" /> が積閉集合ならば、<InlineMath math="S^{-1}R" /> はネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^{-1}R" /> のイデアル <InlineMath math="J" /> に対し、<InlineMath math="I = \iota^{-1}(J)" /> は <InlineMath math="R" /> のイデアルである（<InlineMath math="R" /> が整域で <InlineMath math="0 \notin S" /> なら <InlineMath math="I = J \cap R" /> である）。まず</p>
                <BlockMath math="J = \{a/s \mid a \in I,\ s \in S\}" />
                <p>を示す。<InlineMath math="a/s \in J" /> なら <InlineMath math="\iota(a) = a/1 = (s/1)(a/s) \in J" /> なので <InlineMath math="a \in I" /> である。逆に <InlineMath math="a \in I" />、<InlineMath math="s \in S" /> なら <InlineMath math="a/s = (1/s)(a/1) \in J" /> である。</p>
                <p className="mt-2"><InlineMath math="R" /> はネーター環なので <InlineMath math="I = (a_1, \ldots, a_k)" /> と書ける。<InlineMath math="J" /> の元 <InlineMath math="a/s" /> は <InlineMath math="\displaystyle a = \sum_i r_i a_i" /> と書けるので</p>
                <BlockMath math="a/s = \sum_i (r_i/s)(a_i/1)" />
                <p>となり、<InlineMath math="J = (a_1/1, \ldots, a_k/1)" /> は有限生成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                素イデアルでの局所化について、イデアルを具体的に求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 9.2-4 (<InlineMath math="\mathbb{Z}_{(p)}" /> のイデアル)</span>}>
                <p>素数 <InlineMath math="p" /> について <InlineMath math="\mathbb{Z}_{(p)} = \{a/b \in \mathbb{Q} \mid p \nmid b\}" /> とする。<InlineMath math="0" /> でない元 <InlineMath math="a/b" /> は、<InlineMath math="a = p^k a'" />（<InlineMath math="p \nmid a'" />）と書くと <InlineMath math="a/b = p^k \cdot (a'/b)" /> であり、<InlineMath math="a'/b" /> は逆元 <InlineMath math="b/a'" /> を <InlineMath math="\mathbb{Z}_{(p)}" /> にもつ単元である。<InlineMath math="(0)" /> でないイデアル <InlineMath math="J" /> について、<InlineMath math="J" /> の <InlineMath math="0" /> でない元の指数 <InlineMath math="k" /> の最小値を <InlineMath math="k_0" /> とすると、その元と単元の積で <InlineMath math="p^{k_0} \in J" /> となり、<InlineMath math="J" /> の元はすべて <InlineMath math="p^{k_0}" /> の倍元なので <InlineMath math="J = (p^{k_0})" /> である。よってイデアルは</p>
                <BlockMath math="(0) \subsetneq \cdots \subsetneq (p^2) \subsetneq (p) \subsetneq (1)" />
                <p>で尽くされ、<InlineMath math="\mathbb{Z}_{(p)}" /> は PID である。これは Proposition 9.2-2 と整合している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                剰余環と局所化はネーター性を保ちますが、部分環をとる操作は保ちません。
            </p>

            <ContentBox type="remark" title="ネーター環の部分環">
                <p>ネーター環の部分環はネーター環とは限りません。体 <InlineMath math="k" /> 上の無限変数多項式環 <InlineMath math="k[x_1, x_2, \ldots]" /> は整域なので商体 <InlineMath math="k(x_1, x_2, \ldots)" /> をもちます。商体は体なのでネーター環ですが、その部分環 <InlineMath math="k[x_1, x_2, \ldots]" /> はネーター環ではありません（Example 9.2-2）。有限個の変数の多項式環の部分環でも、たとえば <InlineMath math="k[x, y]" /> の部分環 <InlineMath math="k[x, xy, xy^2, xy^3, \ldots]" /> はネーター環でないことが知られています。ネーター性は「イデアルの大きさ」についての条件なので、環を小さくすると壊れることがあるのです。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべてのイデアルが有限生成な可換環をネーター環という。体、PID、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> はネーター環である。</li>
                    <li>ネーター環であることは、昇鎖条件とも極大条件とも同値である。</li>
                    <li>ネーター環の剰余環と局所化はネーター環である。</li>
                    <li>ネーター環の部分環はネーター環とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
