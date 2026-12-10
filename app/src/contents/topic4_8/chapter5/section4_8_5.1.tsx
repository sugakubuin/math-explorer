import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BifurcationAndCodimension() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">パラメータを含む系で、パラメータを動かしたときに、相図の位相的な構造が変わる現象を分岐といいます。これまでの章で、双曲型の平衡点は、パラメータの摂動に対して構造安定であることを見ました。したがって、平衡点の分岐は、非双曲型の平衡点でのみ起こります。本節では、分岐を厳密に定義し、分岐を分類する基準としての余次元の概念を導入します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分岐の定義</h2>
            <p className="leading-relaxed">パラメータ <InlineMath math="\mu\in\mathbb{R}^k" /> を含む系 <InlineMath math="\dot x = f(x,\mu)" /> を考えます。ここで <InlineMath math="f" /> は <InlineMath math="(x,\mu)" /> について <InlineMath math="C^r" /> 級（<InlineMath math="r\ge1" />）とします。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (分岐値)">
                <p>パラメータの値 <InlineMath math="\mu_0" /> が、点 <InlineMath math="p_0" /> の近傍に関する<b>分岐値（bifurcation value）</b>であるとは、<InlineMath math="\mu_0" /> の任意の近傍に、<InlineMath math="\mu_1,\mu_2" /> で、<InlineMath math="p_0" /> のある近傍で、<InlineMath math="\dot x = f(x,\mu_1)" /> と <InlineMath math="\dot x = f(x,\mu_2)" /> が位相同値でないものがあることをいう。このとき <InlineMath math="(p_0,\mu_0)" /> を<b>分岐点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (サドル・ノード分岐)">
                <p><InlineMath math="\dot x = \mu-x^2" /> では、<InlineMath math="\mu<0" /> で平衡点がなく、<InlineMath math="\mu = 0" /> で平衡点 <InlineMath math="x = 0" />（非双曲型）が1つ、<InlineMath math="\mu>0" /> で <InlineMath math="x = \pm\sqrt\mu" /> の2つの平衡点が現れる。平衡点の個数が違うので、位相同値でなく、<InlineMath math="\mu_0 = 0" /> は分岐値である。<InlineMath math="f_x = -2x" /> より、<InlineMath math="x = \sqrt\mu" /> は <InlineMath math="f_x<0" /> の沈点、<InlineMath math="x = -\sqrt\mu" /> は <InlineMath math="f_x>0" /> の湧点である。</p>
            </ContentBox>
            <p className="leading-relaxed">次の命題は、分岐が起こる場所を絞り込みます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (平衡点の分岐の必要条件)">
                <p><InlineMath math="f(p_0,\mu_0) = 0" /> で、<InlineMath math="D_xf(p_0,\mu_0)" /> が双曲型ならば、<InlineMath math="\mu_0" /> は <InlineMath math="p_0" /> の近傍に関する分岐値でない。すなわち、平衡点の分岐は、<InlineMath math="D_xf" /> が虚軸上に固有値をもつ点でのみ起こる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.2-1 により、<InlineMath math="\mu_0" /> の近傍で、<InlineMath math="p_0" /> の近傍に、双曲型の平衡点 <InlineMath math="p(\mu)" /> がただ1つ存在し、不安定次元は一定である。他に平衡点はない。Corollary 3.4-1 により、各 <InlineMath math="\mu" /> で、<InlineMath math="p(\mu)" /> の近傍の流れは、線形化に局所的に共役で、線形化の型は <InlineMath math="\mu" /> によらず（固有値の符号が不変なので）安定部分空間の次元で決まる。したがって、すべての <InlineMath math="\mu" /> で、局所的な流れは位相同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">余次元</h2>
            <p className="leading-relaxed">分岐が起こる条件は、パラメータを動かして、特別な条件が満たされたときです。その条件の数が余次元です。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (余次元)">
                <p>ベクトル場の空間の部分集合 <InlineMath math="\Sigma" />（ある種の分岐を起こす系の全体）が、滑らかな部分多様体として、<InlineMath math="k" /> 個の独立な条件で定義されるとき、この分岐の<b>余次元（codimension）</b>は <InlineMath math="k" /> であるという。余次元 <InlineMath math="k" /> の分岐は、一般には <InlineMath math="k" /> 個以上のパラメータをもつ族で、横断的に現れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (1次元系の余次元)">
                <p>1次元系 <InlineMath math="\dot x = f(x)" /> で、平衡点が非双曲型であるとは、<InlineMath math="f(p) = 0" /> に加えて <InlineMath math="f'(p) = 0" /> が成り立つことで、この条件1つで定まる。これが余次元1の分岐（サドル・ノード分岐）である。さらに <InlineMath math="f''(p) = 0" /> も成り立つ場合は、条件が2つになり、余次元2の分岐（カスプ分岐）になる。</p>
                <p>2パラメータ族 <InlineMath math="\dot x = \mu_1+\mu_2x-x^3" /> は、<InlineMath math="\mu_1 = \mu_2 = 0" /> で <InlineMath math="f = f' = f'' = 0" /> となる、余次元2の特異点を含む。</p>
            </ContentBox>
            <p className="leading-relaxed">余次元1の非双曲型平衡点は、線形化の固有値の位置で、2つに分類されます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (余次元1の非双曲型平衡点)">
                <p>非双曲型の平衡点で、固有値の条件が1つの等式のみ（余次元1）で表されるとき、<InlineMath math="D_xf" /> の虚軸上の固有値は、次のどちらかである。</p>
                <p>(1) 単純な固有値 <InlineMath math="0" /> が1つ（<InlineMath math="\det D_xf = 0" />）。</p>
                <p>(2) 単純な共役な固有値の組 <InlineMath math="\pm i\omega" />（<InlineMath math="\omega>0" />）が1組。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実行列の固有値は、実数か、共役な複素数の組である。実数の固有値が虚軸上にあるのは、固有値 <InlineMath math="0" /> のとき、複素数の固有値が虚軸上にあるのは、共役な組 <InlineMath math="\pm i\omega" /> のときである。固有値 <InlineMath math="0" /> をもつ条件は、<InlineMath math="\det D_xf = 0" /> の1つの等式で、<InlineMath math="\pm i\omega" /> をもつ条件は、特性多項式 <InlineMath math="p" /> について <InlineMath math="p(i\omega) = 0" /> となる実数 <InlineMath math="\omega" /> が存在することで、実部と虚部の2つの等式に対し、未知数 <InlineMath math="\omega" /> が1つ自由に選べるので、行列の空間の中で、条件は差し引き1つの等式になる。他の組合せ（<InlineMath math="0" /> が重複、<InlineMath math="\pm i\omega" /> が複数組、<InlineMath math="0" /> と <InlineMath math="\pm i\omega" /> の同時）は、条件が2つ以上必要になるので、余次元が2以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">離散時間の分岐</h2>
            <p className="leading-relaxed">写像の不動点では、固有値が単位円周を横切るときに分岐が起こります。</p>

            <ContentBox type="definition" title="Definition 5.1-3 (写像の余次元1の分岐)">
                <p>写像 <InlineMath math="x\mapsto F(x,\mu)" /> の不動点 <InlineMath math="p" /> で、<InlineMath math="D_xF" /> の固有値が単位円周上にあるとき、余次元1の場合は次の3つである。固有値が <InlineMath math="1" /> のとき<b>サドル・ノード分岐</b>、<InlineMath math="-1" /> のとき<b>周期倍分岐</b>、単純な複素共役の組 <InlineMath math="e^{\pm i\theta}" />（<InlineMath math="e^{ik\theta}\ne1,\ k = 1,2,3,4" />）のとき<b>ナイマルク＝サッカー分岐</b>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (ロジスティック写像)">
                <p>ロジスティック写像 <InlineMath math="f_r(x) = rx(1-x)" /> で、不動点 <InlineMath math="0" /> の固有値は <InlineMath math="f_r'(0) = r" /> で、<InlineMath math="r = 1" /> で固有値 <InlineMath math="1" /> となる。このとき不動点 <InlineMath math="0" /> と <InlineMath math="p_r = 1-1/r" /> が一致し、安定性を交換する。不動点 <InlineMath math="p_r" /> の固有値は <InlineMath math="2-r" /> で、<InlineMath math="r = 3" /> で <InlineMath math="-1" /> となり、周期倍分岐が起こる（Proposition 2.1-2）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、分岐理論の全体の見取り図を整理します。</p>

            <ContentBox type="remark" title="分岐の分類と定性的な見取り図">
                <p>余次元1の平衡点の分岐は、連続時間では、サドル・ノード分岐（固有値 <InlineMath math="0" />）とホップ分岐（固有値 <InlineMath math="\pm i\omega" />）の2つです。前者は平衡点の生成と消滅、後者は平衡点からの周期軌道の生成を表します。分岐点の近傍の局所的な構造は、中心多様体（第4章）に縮約し、標準形（§4.3）に変換して調べます。この手順で、分岐の型ごとに、いくつかの非退化条件（固有値の横断性、非線形項の係数が <InlineMath math="0" /> でないこと）を課すと、局所的な相図がパラメータとともにどう変化するかが決まります。次の節から、その分類を行います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分岐とは、パラメータの変化で、局所的な位相同値類が変わることである（Definition 5.1-1）。</li>
                    <li>平衡点の分岐は、非双曲型の平衡点でのみ起こり、余次元1では固有値 <InlineMath math="0" /> か <InlineMath math="\pm i\omega" /> のどちらかである（Proposition 5.1-1、Proposition 5.1-2）。</li>
                    <li>写像の余次元1の分岐は、固有値 <InlineMath math="1" />、<InlineMath math="-1" />、<InlineMath math="e^{\pm i\theta}" /> に対応する（Definition 5.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
